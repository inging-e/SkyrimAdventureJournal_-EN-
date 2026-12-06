// ============================================================================
// SkyrimAdventureJournal (Global/EN Base) - src/Paths.cpp [Part 1 / 4]
// ============================================================================
#define WIN32_LEAN_AND_MEAN
#define NOMINMAX
#include <Windows.h>
#include <ShlObj.h>
#include <objbase.h>
#include <wincodec.h>

#pragma comment(lib, "windowscodecs.lib")
#pragma comment(lib, "ole32.lib")

#include "Paths.h"

#include <algorithm>
#include <cctype>
#include <cstring>
#include <fstream>
#include <mutex>
#include <sstream>
#include <string>
#include <unordered_map>
#include <vector>

namespace JournalPaths
{
    namespace
    {
        constexpr std::uintmax_t kMaxPortraitBytes = 1536ULL * 1024ULL;       // 1.5 MB cap (prevents UI hitch)
        constexpr std::uintmax_t kMaxAiJsonBytes = 512ULL * 1024ULL;          // 512 KB cap
        constexpr std::uintmax_t kMaxSaveShotEncodedBytes = 512ULL * 1024ULL; // .ess JPEG output cap
        constexpr std::size_t kMaxEssScanCount = 50;                          // Max latest .ess headers to scan

        struct CachedFileText
        {
            std::filesystem::path path;
            std::filesystem::file_time_type mtime{};
            std::uintmax_t size = 0;
            std::string content;
        };

        struct CachedSaveShot
        {
            std::filesystem::path path;
            std::filesystem::file_time_type mtime{};
            std::uintmax_t size = 0;
            std::string playerKey;
            std::string dataUrl;
        };

        std::mutex g_cacheMtx;
        CachedFileText g_portraitCache;
        CachedSaveShot g_saveShotCache;
        CachedFileText g_aiJsonCache;

        std::string Trim(std::string s)
        {
            auto isSpace = [](unsigned char c) { return c == ' ' || c == '\t' || c == '\r' || c == '\n'; };
            while (!s.empty() && isSpace(static_cast<unsigned char>(s.front()))) {
                s.erase(s.begin());
            }
            while (!s.empty() && isSpace(static_cast<unsigned char>(s.back()))) {
                s.pop_back();
            }
            return s;
        }

        std::string ToLowerAscii(std::string s)
        {
            std::transform(s.begin(), s.end(), s.begin(), [](unsigned char c) {
                return static_cast<char>(std::tolower(c));
            });
            return s;
        }

        std::string ToUpperAscii(std::string s)
        {
            std::transform(s.begin(), s.end(), s.begin(), [](unsigned char c) {
                return static_cast<char>(std::toupper(c));
            });
            return s;
        }

        std::string StripUtf8Bom(std::string s)
        {
            if (s.size() >= 3 &&
                static_cast<unsigned char>(s[0]) == 0xEF &&
                static_cast<unsigned char>(s[1]) == 0xBB &&
                static_cast<unsigned char>(s[2]) == 0xBF) {
                s.erase(0, 3);
            }
            return s;
        }

        std::string StripInlineComment(const std::string& raw)
        {
            std::string t = Trim(raw);
            if (t == ";") {
                return t; // Allow literal semicolon key binding
            }
            bool inQuotes = false;
            for (std::size_t i = 0; i < t.size(); ++i) {
                char c = t[i];
                if (c == '"') {
                    inQuotes = !inQuotes;
                    continue;
                }
                if (!inQuotes) {
                    if (c == ';') {
                        t = Trim(t.substr(0, i));
                        break;
                    }
                    if (c == '#' && (i == 0 || t[i - 1] == ' ' || t[i - 1] == '\t')) {
                        t = Trim(t.substr(0, i));
                        break;
                    }
                }
            }
            if (t.size() >= 2 && t.front() == '"' && t.back() == '"') {
                t = t.substr(1, t.size() - 2);
            }
            return t;
        }

        std::vector<std::string> SplitPlus(const std::string& s)
        {
            std::vector<std::string> out;
            std::stringstream ss(s);
            std::string item;
            while (std::getline(ss, item, '+')) {
                std::string t = Trim(item);
                if (!t.empty()) {
                    out.push_back(std::move(t));
                }
            }
            return out;
        }

        bool ParseBoolValue(const std::string& val, bool defaultVal)
        {
            std::string low = ToLowerAscii(Trim(val));
            if (low == "true" || low == "1" || low == "yes" || low == "on") {
                return true;
            }
            if (low == "false" || low == "0" || low == "no" || low == "off") {
                return false;
            }
            return defaultVal;
        }

        // UTF-8 strict first, then ANSI (CP_ACP) fallback for non-English/legacy paths
        std::wstring StringToWideUtf8OrAnsi(const std::string& input)
        {
            if (input.empty()) {
                return {};
            }
            int needed = MultiByteToWideChar(
                CP_UTF8,
                MB_ERR_INVALID_CHARS,
                input.data(),
                static_cast<int>(input.size()),
                nullptr,
                0);
            if (needed > 0) {
                std::wstring wide(static_cast<std::size_t>(needed), L'\0');
                MultiByteToWideChar(
                    CP_UTF8,
                    MB_ERR_INVALID_CHARS,
                    input.data(),
                    static_cast<int>(input.size()),
                    wide.data(),
                    needed);
                return wide;
            }

            needed = MultiByteToWideChar(
                CP_ACP,
                0,
                input.data(),
                static_cast<int>(input.size()),
                nullptr,
                0);
            if (needed > 0) {
                std::wstring wide(static_cast<std::size_t>(needed), L'\0');
                MultiByteToWideChar(
                    CP_ACP,
                    0,
                    input.data(),
                    static_cast<int>(input.size()),
                    wide.data(),
                    needed);
                return wide;
            }
            return {};
        }

        std::filesystem::path GetKnownFolder(REFKNOWNFOLDERID folderId)
        {
            PWSTR rawPath = nullptr;
            std::filesystem::path result;
            if (SUCCEEDED(SHGetKnownFolderPath(folderId, 0, nullptr, &rawPath)) && rawPath) {
                result = std::filesystem::path(rawPath);
                CoTaskMemFree(rawPath);
            }
            return result;
        }

        std::filesystem::path GetMyGamesSkyrimDirectory(const std::filesystem::path& skseLogDir)
        {
            if (!skseLogDir.empty()) {
                std::filesystem::path norm = skseLogDir.lexically_normal();
                if (norm.filename().empty() && norm.has_parent_path()) {
                    norm = norm.parent_path();
                }
                std::filesystem::path myGamesSkyrim = norm.parent_path();
                if (!myGamesSkyrim.empty()) {
                    return myGamesSkyrim;
                }
            }

            auto docs = GetKnownFolder(FOLDERID_Documents);
            if (!docs.empty()) {
                auto steamDir = docs / L"My Games" / L"Skyrim Special Edition";
                auto gogDir = docs / L"My Games" / L"Skyrim Special Edition GOG";

                std::error_code ec;
                if (!std::filesystem::exists(steamDir, ec) && std::filesystem::exists(gogDir, ec)) {
                    return gogDir;
                }
                return steamDir;
            }
            return {};
        }

        // Parse [General] sLocalSavePath from SkyrimCustom.ini / Skyrim.ini
        std::string ReadLocalSavePathFromIniFile(const std::filesystem::path& iniPath)
        {
            std::error_code ec;
            if (iniPath.empty() || !std::filesystem::exists(iniPath, ec) || ec) {
                return "";
            }
            std::ifstream ifs(iniPath, std::ios::in | std::ios::binary);
            if (!ifs.is_open()) {
                return "";
            }

            std::string section;
            std::string line;
            while (std::getline(ifs, line)) {
                line = StripUtf8Bom(std::move(line));
                std::string trimmed = Trim(line);
                if (trimmed.empty() || trimmed[0] == ';' || trimmed[0] == '#') {
                    continue;
                }
                if (trimmed.front() == '[' && trimmed.back() == ']') {
                    section = ToLowerAscii(Trim(trimmed.substr(1, trimmed.size() - 2)));
                    continue;
                }
                if (section != "general") {
                    continue;
                }
                auto eq = trimmed.find('=');
                if (eq == std::string::npos) {
                    continue;
                }
                std::string key = ToLowerAscii(Trim(trimmed.substr(0, eq)));
                if (key == "slocalsavepath") {
                    std::string val = StripInlineComment(trimmed.substr(eq + 1));
                    if (!val.empty()) {
                        return val;
                    }
                }
            }
            return "";
        }

        std::string ResolveLocalSavePathFromIniFiles(const std::filesystem::path& myGamesSkyrim)
        {
            if (myGamesSkyrim.empty()) {
                return "";
            }
            std::string val = ReadLocalSavePathFromIniFile(myGamesSkyrim / L"SkyrimCustom.ini");
            if (!val.empty()) {
                return val;
            }
            return ReadLocalSavePathFromIniFile(myGamesSkyrim / L"Skyrim.ini");
        }

        std::filesystem::path ResolveSaveSubpath(
            const std::filesystem::path& myGamesSkyrim,
            const std::string& rawLocalSavePath)
        {
            std::string cleaned = Trim(rawLocalSavePath);
            if (cleaned.size() >= 2 && cleaned.front() == '"' && cleaned.back() == '"') {
                cleaned = Trim(cleaned.substr(1, cleaned.size() - 2));
            }
            if (cleaned.empty()) {
                return {};
            }

            std::wstring wide = StringToWideUtf8OrAnsi(cleaned);
            if (wide.empty()) {
                return {};
            }

            // Trim trailing separators unless it is a drive root like "C:\"
            while (wide.size() > 1 && (wide.back() == L'\\' || wide.back() == L'/')) {
                if (wide.size() == 3 && wide[1] == L':') {
                    break;
                }
                wide.pop_back();
            }

            std::filesystem::path p(wide);
            if (p.has_root_name() || p.is_absolute()) {
                return p.lexically_normal();
            }

            // Strip accidental leading single slash so relative path appends cleanly under myGamesSkyrim
            while (!wide.empty() && (wide.front() == L'\\' || wide.front() == L'/')) {
                wide.erase(wide.begin());
            }
            if (wide.empty()) {
                return {};
            }

            if (!myGamesSkyrim.empty()) {
                return (myGamesSkyrim / std::filesystem::path(wide)).lexically_normal();
            }
            return std::filesystem::path(wide).lexically_normal();
        }

        std::filesystem::path GetProfileSavesJournalFolder(
            const std::filesystem::path& skseLogDir,
            const std::string& localSavePathOverride)
        {
            return GetSavesDirectory(skseLogDir, localSavePathOverride) / L"SkyrimAdventureJournal";
        }

        std::filesystem::path GetDesktopJournalFolder(
            const std::filesystem::path& skseLogDir,
            const std::string& localSavePathOverride)
        {
            auto desktop = GetKnownFolder(FOLDERID_Desktop);
            if (!desktop.empty()) {
                return desktop / L"Skyrim_Adventure_Journal";
            }
            return GetProfileSavesJournalFolder(skseLogDir, localSavePathOverride);
        }

        std::unordered_map<std::string, std::string> ReadIniKeyValues()
        {
            std::unordered_map<std::string, std::string> kv;
            std::filesystem::path iniPath = GetPluginDirectory() / L"SkyrimAdventureJournal.ini";
            std::ifstream ifs(iniPath, std::ios::in | std::ios::binary);
            if (!ifs.is_open()) {
                return kv;
            }

            std::string line;
            while (std::getline(ifs, line)) {
                line = StripUtf8Bom(std::move(line));
                std::string trimmed = Trim(line);
                if (trimmed.empty() || trimmed[0] == ';' || trimmed[0] == '#' || trimmed[0] == '[') {
                    continue;
                }
                auto eq = trimmed.find('=');
                if (eq == std::string::npos) {
                    continue;
                }
                std::string key = ToLowerAscii(Trim(trimmed.substr(0, eq)));
                std::string val = StripInlineComment(trimmed.substr(eq + 1));
                if (!key.empty()) {
                    kv[std::move(key)] = std::move(val);
                }
            }
            return kv;
        }
// ==================== [END OF PART 1 / 4] ====================
// ==================== [START OF PART 2 / 4] ====================
        std::string Base64Encode(const std::vector<std::uint8_t>& data)
        {
            static constexpr char kTable[] =
                "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            std::string out;
            out.reserve(((data.size() + 2) / 3) * 4);

            std::size_t i = 0;
            while (i + 3 <= data.size()) {
                std::uint32_t n = (static_cast<std::uint32_t>(data[i]) << 16) |
                                  (static_cast<std::uint32_t>(data[i + 1]) << 8) |
                                  static_cast<std::uint32_t>(data[i + 2]);
                out.push_back(kTable[(n >> 18) & 0x3F]);
                out.push_back(kTable[(n >> 12) & 0x3F]);
                out.push_back(kTable[(n >> 6) & 0x3F]);
                out.push_back(kTable[n & 0x3F]);
                i += 3;
            }

            if (i < data.size()) {
                std::uint32_t n = static_cast<std::uint32_t>(data[i]) << 16;
                if (i + 1 < data.size()) {
                    n |= static_cast<std::uint32_t>(data[i + 1]) << 8;
                }
                out.push_back(kTable[(n >> 18) & 0x3F]);
                out.push_back(kTable[(n >> 12) & 0x3F]);
                out.push_back((i + 1 < data.size()) ? kTable[(n >> 6) & 0x3F] : '=');
                out.push_back('=');
            }
            return out;
        }

        std::string ExtractJsonObjectText(std::string raw)
        {
            raw = Trim(StripUtf8Bom(std::move(raw)));
            if (raw.empty()) {
                return "";
            }

            // Strip markdown code fence (```json ... ```) if present
            auto firstFence = raw.find("```");
            if (firstFence != std::string::npos) {
                auto contentStart = raw.find('\n', firstFence + 3);
                if (contentStart != std::string::npos) {
                    auto closeFence = raw.find("```", contentStart + 1);
                    if (closeFence != std::string::npos) {
                        raw = Trim(raw.substr(contentStart + 1, closeFence - contentStart - 1));
                    }
                }
            }

            if (raw.size() < 2 || raw.front() != '{' || raw.back() != '}') {
                return "";
            }
            return raw;
        }

        // --------------------------------------------------------
        // .ess save file header parser & WIC JPEG encoder (SEH + shared-read safe)
        // --------------------------------------------------------
        struct EssHeaderInfo
        {
            std::uint32_t version = 0;
            std::uint32_t headerSize = 0;
            std::string playerName;
            std::uint32_t shotWidth = 0;
            std::uint32_t shotHeight = 0;
        };

        bool ReadHandleExact(HANDLE hFile, void* dst, std::size_t bytesToRead)
        {
            auto* ptr = static_cast<std::uint8_t*>(dst);
            std::size_t totalRead = 0;
            while (totalRead < bytesToRead) {
                DWORD chunk = static_cast<DWORD>(std::min<std::size_t>(bytesToRead - totalRead, 1024ULL * 1024ULL));
                DWORD got = 0;
                if (!ReadFile(hFile, ptr + totalRead, chunk, &got, nullptr) || got == 0) {
                    return false;
                }
                totalRead += got;
            }
            return true;
        }

        bool ReadU16LE(const std::vector<std::uint8_t>& buf, std::size_t& pos, std::uint16_t& out)
        {
            if (pos + 2 > buf.size()) {
                return false;
            }
            out = static_cast<std::uint16_t>(buf[pos]) |
                  (static_cast<std::uint16_t>(buf[pos + 1]) << 8);
            pos += 2;
            return true;
        }

        bool ReadU32LE(const std::vector<std::uint8_t>& buf, std::size_t& pos, std::uint32_t& out)
        {
            if (pos + 4 > buf.size()) {
                return false;
            }
            out = static_cast<std::uint32_t>(buf[pos]) |
                  (static_cast<std::uint32_t>(buf[pos + 1]) << 8) |
                  (static_cast<std::uint32_t>(buf[pos + 2]) << 16) |
                  (static_cast<std::uint32_t>(buf[pos + 3]) << 24);
            pos += 4;
            return true;
        }

        bool ReadWStringEss(const std::vector<std::uint8_t>& buf, std::size_t& pos, std::string* outStr)
        {
            std::uint16_t len = 0;
            if (!ReadU16LE(buf, pos, len)) {
                return false;
            }
            if (pos + len > buf.size()) {
                return false;
            }
            if (outStr) {
                outStr->assign(reinterpret_cast<const char*>(buf.data() + pos), len);
            }
            pos += len;
            return true;
        }

        bool ParseEssHeaderFromHandle(HANDLE hFile, EssHeaderInfo& out)
        {
            std::uint8_t prefix[17]{};
            if (!ReadHandleExact(hFile, prefix, sizeof(prefix))) {
                return false;
            }
            if (std::memcmp(prefix, "TESV_SAVEGAME", 13) != 0) {
                return false;
            }
            std::uint32_t headerSize =
                static_cast<std::uint32_t>(prefix[13]) |
                (static_cast<std::uint32_t>(prefix[14]) << 8) |
                (static_cast<std::uint32_t>(prefix[15]) << 16) |
                (static_cast<std::uint32_t>(prefix[16]) << 24);

            if (headerSize < 32 || headerSize > 65536) {
                return false;
            }

            std::vector<std::uint8_t> hdr(headerSize);
            if (!ReadHandleExact(hFile, hdr.data(), hdr.size())) {
                return false;
            }

            std::size_t pos = 0;
            std::uint32_t saveNumber = 0;
            std::uint32_t playerLevel = 0;
            std::uint16_t playerSex = 0;
            std::uint32_t skipExp1 = 0;
            std::uint32_t skipExp2 = 0;
            std::uint32_t skipFt1 = 0;
            std::uint32_t skipFt2 = 0;

            if (!ReadU32LE(hdr, pos, out.version)) return false;
            if (!ReadU32LE(hdr, pos, saveNumber)) return false;
            if (!ReadWStringEss(hdr, pos, &out.playerName)) return false;
            if (!ReadU32LE(hdr, pos, playerLevel)) return false;
            if (!ReadWStringEss(hdr, pos, nullptr)) return false; // playerLocation
            if (!ReadWStringEss(hdr, pos, nullptr)) return false; // gameDate
            if (!ReadWStringEss(hdr, pos, nullptr)) return false; // playerRaceEditorId
            if (!ReadU16LE(hdr, pos, playerSex)) return false;
            if (!ReadU32LE(hdr, pos, skipExp1)) return false;     // playerCurExp
            if (!ReadU32LE(hdr, pos, skipExp2)) return false;     // playerLvlUpExp
            if (!ReadU32LE(hdr, pos, skipFt1)) return false;      // FILETIME low
            if (!ReadU32LE(hdr, pos, skipFt2)) return false;      // FILETIME high
            if (!ReadU32LE(hdr, pos, out.shotWidth)) return false;
            if (!ReadU32LE(hdr, pos, out.shotHeight)) return false;

            out.headerSize = headerSize;
            return true;
        }

        template <class T>
        struct ScopedComPtr
        {
            T* ptr = nullptr;
            ~ScopedComPtr()
            {
                if (ptr) {
                    ptr->Release();
                }
            }
            T** put() { return &ptr; }
            T* operator->() const { return ptr; }
            explicit operator bool() const { return ptr != nullptr; }
        };

        __declspec(noinline) bool EncodeBgr24ToJpegImpl(
            const std::uint8_t* bgrPixels,
            std::uint32_t width,
            std::uint32_t height,
            std::vector<std::uint8_t>* outJpeg)
        {
            if (!bgrPixels || width == 0 || height == 0 || !outJpeg) {
                return false;
            }
            outJpeg->clear();

            HRESULT hrInit = CoInitializeEx(nullptr, COINIT_MULTITHREADED);
            bool needUninit = (hrInit == S_OK || hrInit == S_FALSE);
            if (FAILED(hrInit) && hrInit != RPC_E_CHANGED_MODE) {
                return false;
            }

            bool ok = false;
            {
                ScopedComPtr<IWICImagingFactory> factory;
                ScopedComPtr<IStream> memStream;
                ScopedComPtr<IWICBitmapEncoder> encoder;
                ScopedComPtr<IWICBitmapFrameEncode> frame;
                ScopedComPtr<IPropertyBag2> props;

                HRESULT hr = CoCreateInstance(
                    CLSID_WICImagingFactory,
                    nullptr,
                    CLSCTX_INPROC_SERVER,
                    IID_PPV_ARGS(factory.put()));

                if (SUCCEEDED(hr)) {
                    hr = CreateStreamOnHGlobal(nullptr, TRUE, memStream.put());
                }
                if (SUCCEEDED(hr)) {
                    hr = factory->CreateEncoder(GUID_ContainerFormatJpeg, nullptr, encoder.put());
                }
                if (SUCCEEDED(hr)) {
                    hr = encoder->Initialize(memStream.ptr, WICBitmapEncoderNoCache);
                }
                if (SUCCEEDED(hr)) {
                    hr = encoder->CreateNewFrame(frame.put(), props.put());
                }
                if (SUCCEEDED(hr)) {
                    if (props) {
                        PROPBAG2 opt{};
                        opt.pstrName = const_cast<LPOLESTR>(L"ImageQuality");
                        VARIANT var{};
                        var.vt = VT_R4;
                        var.fltVal = 0.82f;
                        props->Write(1, &opt, &var);
                    }
                    hr = frame->Initialize(props.ptr);
                }
                if (SUCCEEDED(hr)) {
                    hr = frame->SetSize(width, height);
                }
                if (SUCCEEDED(hr)) {
                    WICPixelFormatGUID pixelFmt = GUID_WICPixelFormat24bppBGR;
                    hr = frame->SetPixelFormat(&pixelFmt);
                    if (SUCCEEDED(hr) && IsEqualGUID(pixelFmt, GUID_WICPixelFormat24bppBGR)) {
                        const UINT stride = width * 3u;
                        const UINT bufSize = stride * height;
                        hr = frame->WritePixels(height, stride, bufSize, const_cast<BYTE*>(bgrPixels));
                    } else {
                        hr = E_FAIL;
                    }
                }
                if (SUCCEEDED(hr)) {
                    hr = frame->Commit();
                }
                if (SUCCEEDED(hr)) {
                    hr = encoder->Commit();
                }
                if (SUCCEEDED(hr)) {
                    STATSTG st{};
                    if (SUCCEEDED(memStream->Stat(&st, STATFLAG_NONAME)) &&
                        st.cbSize.QuadPart > 0 &&
                        st.cbSize.QuadPart <= static_cast<ULONGLONG>(kMaxSaveShotEncodedBytes)) {
                        HGLOBAL hMem = nullptr;
                        if (SUCCEEDED(GetHGlobalFromStream(memStream.ptr, &hMem)) && hMem) {
                            const void* rawPtr = GlobalLock(hMem);
                            if (rawPtr) {
                                const auto jpegSize = static_cast<std::size_t>(st.cbSize.QuadPart);
                                outJpeg->assign(
                                    static_cast<const std::uint8_t*>(rawPtr),
                                    static_cast<const std::uint8_t*>(rawPtr) + jpegSize);
                                GlobalUnlock(hMem);
                                ok = !outJpeg->empty();
                            }
                        }
                    }
                }
            }

            if (needUninit) {
                CoUninitialize();
            }
            return ok;
        }

        // MSVC C2712 guard: never place C++ objects with destructors inside __try
        bool SafeEncodeBgr24ToJpegSEH(
            const std::uint8_t* bgrPixels,
            std::uint32_t width,
            std::uint32_t height,
            std::vector<std::uint8_t>* outJpeg)
        {
            __try {
                return EncodeBgr24ToJpegImpl(bgrPixels, width, height, outJpeg);
            } __except (1) {
                return false;
            }
        }

        enum class ExtractEssStatus
        {
            Ok,
            NotFound,
            NameMismatch,
            TooLarge,
            InvalidOrLocked
        };

        std::filesystem::path BuildPreferredEssPath(
            const std::filesystem::path& savesDir,
            const std::string& preferredSaveName)
        {
            std::string cleaned = Trim(preferredSaveName);
            if (cleaned.empty()) {
                return {};
            }
            std::wstring wide = StringToWideUtf8OrAnsi(cleaned);
            if (wide.empty()) {
                return {};
            }
            std::filesystem::path rawPath(wide);
            std::filesystem::path fname = rawPath.filename();
            if (fname.empty()) {
                return {};
            }
            std::string extLow = ToLowerAscii(PathToUtf8(fname.extension()));
            if (extLow != ".ess") {
                fname += L".ess";
            }
            return savesDir / fname;
        }

        ExtractEssStatus TryExtractSaveShotFromFile(
            const std::filesystem::path& filePath,
            const std::string& targetPlayerKey,
            std::string& outDataUrl,
            bool* outTooLarge)
        {
            outDataUrl.clear();
            std::error_code ec;
            if (filePath.empty() ||
                !std::filesystem::exists(filePath, ec) ||
                !std::filesystem::is_regular_file(filePath, ec) || ec) {
                return ExtractEssStatus::NotFound;
            }

            auto fsize = std::filesystem::file_size(filePath, ec);
            if (ec || fsize < 64) {
                return ExtractEssStatus::InvalidOrLocked;
            }
            auto mtime = std::filesystem::last_write_time(filePath, ec);
            if (ec) {
                return ExtractEssStatus::InvalidOrLocked;
            }

            // Cache hit: return immediately without disk re-parse
            {
                std::lock_guard<std::mutex> lock(g_cacheMtx);
                if (g_saveShotCache.path == filePath &&
                    g_saveShotCache.mtime == mtime &&
                    g_saveShotCache.size == fsize &&
                    g_saveShotCache.playerKey == targetPlayerKey &&
                    !g_saveShotCache.dataUrl.empty()) {
                    outDataUrl = g_saveShotCache.dataUrl;
                    return ExtractEssStatus::Ok;
                }
            }

            struct ScopedHandle
            {
                HANDLE h = INVALID_HANDLE_VALUE;
                ~ScopedHandle()
                {
                    if (h != INVALID_HANDLE_VALUE) {
                        CloseHandle(h);
                    }
                }
            };

            ScopedHandle fileHandle;
            fileHandle.h = CreateFileW(
                filePath.c_str(),
                GENERIC_READ,
                FILE_SHARE_READ | FILE_SHARE_WRITE | FILE_SHARE_DELETE,
                nullptr,
                OPEN_EXISTING,
                FILE_ATTRIBUTE_NORMAL,
                nullptr);

            if (fileHandle.h == INVALID_HANDLE_VALUE) {
                return ExtractEssStatus::InvalidOrLocked;
            }

            EssHeaderInfo hdr{};
            if (!ParseEssHeaderFromHandle(fileHandle.h, hdr)) {
                return ExtractEssStatus::InvalidOrLocked;
            }

            // Strict playerName cross-verification against current in-game character
            if (!targetPlayerKey.empty()) {
                if (ToLowerAscii(Trim(hdr.playerName)) != targetPlayerKey) {
                    return ExtractEssStatus::NameMismatch;
                }
            }

            if (hdr.shotWidth == 0 || hdr.shotHeight == 0 ||
                hdr.shotWidth > 2048 || hdr.shotHeight > 2048) {
                return ExtractEssStatus::InvalidOrLocked;
            }

            // SE/AE (version >= 12): 4-byte RGBA, older LE: 3-byte RGB
            const std::uint32_t bpp = (hdr.version >= 12) ? 4u : 3u;
            const std::uint64_t pixelCount = static_cast<std::uint64_t>(hdr.shotWidth) * hdr.shotHeight;
            const std::uint64_t rawBytes = pixelCount * bpp;
            const std::uint64_t requiredFileBytes = 17ULL + hdr.headerSize + rawBytes;

            if (rawBytes == 0 || rawBytes > 16ULL * 1024ULL * 1024ULL || requiredFileBytes > fsize) {
                return ExtractEssStatus::InvalidOrLocked;
            }

            std::vector<std::uint8_t> rawPixels(static_cast<std::size_t>(rawBytes));
            if (!ReadHandleExact(fileHandle.h, rawPixels.data(), rawPixels.size())) {
                return ExtractEssStatus::InvalidOrLocked;
            }

            std::vector<std::uint8_t> bgrPixels(static_cast<std::size_t>(pixelCount * 3ULL));
            for (std::uint64_t p = 0; p < pixelCount; ++p) {
                const std::size_t srcIdx = static_cast<std::size_t>(p * bpp);
                const std::size_t dstIdx = static_cast<std::size_t>(p * 3ULL);
                bgrPixels[dstIdx + 0] = rawPixels[srcIdx + 2]; // B
                bgrPixels[dstIdx + 1] = rawPixels[srcIdx + 1]; // G
                bgrPixels[dstIdx + 2] = rawPixels[srcIdx + 0]; // R
            }

            std::vector<std::uint8_t> jpegBytes;
            if (!SafeEncodeBgr24ToJpegSEH(bgrPixels.data(), hdr.shotWidth, hdr.shotHeight, &jpegBytes) ||
                jpegBytes.empty()) {
                return ExtractEssStatus::InvalidOrLocked;
            }

            if (jpegBytes.size() > kMaxSaveShotEncodedBytes) {
                if (outTooLarge) {
                    *outTooLarge = true;
                }
                return ExtractEssStatus::TooLarge;
            }

            outDataUrl = "data:image/jpeg;base64," + Base64Encode(jpegBytes);
            {
                std::lock_guard<std::mutex> lock(g_cacheMtx);
                g_saveShotCache = { filePath, mtime, fsize, targetPlayerKey, outDataUrl };
            }
            return ExtractEssStatus::Ok;
        }
    }
// ==================== [END OF PART 2 / 4] ====================
// ==================== [START OF PART 3 / 4] ====================
    std::filesystem::path Utf8ToPath(const std::string& utf8)
    {
        if (utf8.empty()) {
            return {};
        }
        std::wstring wide = StringToWideUtf8OrAnsi(utf8);
        if (!wide.empty()) {
            return std::filesystem::path(wide);
        }
        return std::filesystem::path(utf8);
    }

    std::string PathToUtf8(const std::filesystem::path& path)
    {
        if (path.empty()) {
            return "";
        }
        const std::wstring wide = path.wstring();
        if (wide.empty()) {
            return "";
        }
        int needed = WideCharToMultiByte(CP_UTF8, 0, wide.data(), static_cast<int>(wide.size()), nullptr, 0, nullptr, nullptr);
        if (needed <= 0) {
            return "";
        }
        std::string utf8(static_cast<std::size_t>(needed), '\0');
        WideCharToMultiByte(CP_UTF8, 0, wide.data(), static_cast<int>(wide.size()), utf8.data(), needed, nullptr, nullptr);
        return utf8;
    }

    std::filesystem::path GetPluginDirectory()
    {
        HMODULE hMod = nullptr;
        if (GetModuleHandleExW(
                GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS | GET_MODULE_HANDLE_EX_FLAG_UNCHANGED_REFCOUNT,
                reinterpret_cast<LPCWSTR>(&GetPluginDirectory),
                &hMod) &&
            hMod) {
            wchar_t buffer[MAX_PATH * 4]{};
            DWORD len = GetModuleFileNameW(hMod, buffer, static_cast<DWORD>(std::size(buffer)));
            if (len > 0) {
                return std::filesystem::path(buffer).parent_path();
            }
        }
        return std::filesystem::current_path();
    }

    std::filesystem::path GetSavesDirectory(
        const std::filesystem::path& skseLogDir,
        const std::string& localSavePathOverride)
    {
        std::filesystem::path myGamesSkyrim = GetMyGamesSkyrimDirectory(skseLogDir);

        // Priority 1: Live engine sLocalSavePath:General (captures MO2 VFS __MO_Saves\, custom profiles, etc.)
        if (!localSavePathOverride.empty()) {
            auto resolved = ResolveSaveSubpath(myGamesSkyrim, localSavePathOverride);
            if (!resolved.empty()) {
                return resolved;
            }
        }

        // Priority 2: Fallback parse of SkyrimCustom.ini -> Skyrim.ini [General] sLocalSavePath
        std::string iniLocalSavePath = ResolveLocalSavePathFromIniFiles(myGamesSkyrim);
        if (!iniLocalSavePath.empty()) {
            auto resolved = ResolveSaveSubpath(myGamesSkyrim, iniLocalSavePath);
            if (!resolved.empty()) {
                return resolved;
            }
        }

        // Priority 3: Standard Saves folder fallback
        if (!myGamesSkyrim.empty()) {
            return myGamesSkyrim / L"Saves";
        }
        return std::filesystem::current_path();
    }

    std::filesystem::path GetOutputDirectory(
        const std::filesystem::path& skseLogDir,
        const std::string& localSavePathOverride)
    {
        auto kv = ReadIniKeyValues();
        auto it = kv.find("outputfolder");
        if (it != kv.end()) {
            const std::string& val = it->second;
            std::string lowerVal = ToLowerAscii(val);
            if (val.empty() || lowerVal == "profile" || lowerVal == "saves") {
                return GetProfileSavesJournalFolder(skseLogDir, localSavePathOverride);
            }
            if (lowerVal == "desktop") {
                auto overrides = LoadStringOverrides();
                if (auto ov = overrides.find("desktopfoldername"); ov != overrides.end() && !ov->second.empty()) {
                    auto desktop = GetKnownFolder(FOLDERID_Desktop);
                    if (!desktop.empty()) {
                        return desktop / Utf8ToPath(ov->second);
                    }
                }
                return GetDesktopJournalFolder(skseLogDir, localSavePathOverride);
            }
            return Utf8ToPath(val);
        }
        return GetProfileSavesJournalFolder(skseLogDir, localSavePathOverride);
    }

    std::uint32_t ParseKeyNameToScanCode(const std::string& keyName)
    {
        std::string low = ToLowerAscii(Trim(keyName));
        if (low.empty() || low == "none" || low == "disabled" || low == "off") {
            return 0;
        }

        static const std::unordered_map<std::string, std::uint32_t> kMap = {
            // Number row
            { "1", 0x02 }, { "2", 0x03 }, { "3", 0x04 }, { "4", 0x05 }, { "5", 0x06 },
            { "6", 0x07 }, { "7", 0x08 }, { "8", 0x09 }, { "9", 0x0A }, { "0", 0x0B },
            { "-", 0x0C }, { "minus", 0x0C }, { "=", 0x0D }, { "equals", 0x0D },
            { "backspace", 0x0E }, { "tab", 0x0F },
            // Letters
            { "q", 0x10 }, { "w", 0x11 }, { "e", 0x12 }, { "r", 0x13 }, { "t", 0x14 },
            { "y", 0x15 }, { "u", 0x16 }, { "i", 0x17 }, { "o", 0x18 }, { "p", 0x19 },
            { "[", 0x1A }, { "lbracket", 0x1A }, { "]", 0x1B }, { "rbracket", 0x1B },
            { "enter", 0x1C },
            { "a", 0x1E }, { "s", 0x1F }, { "d", 0x20 }, { "f", 0x21 }, { "g", 0x22 },
            { "h", 0x23 }, { "j", 0x24 }, { "k", 0x25 }, { "l", 0x26 },
            { ";", 0x27 }, { "semicolon", 0x27 }, { "'", 0x28 }, { "apostrophe", 0x28 },
            { "`", 0x29 }, { "grave", 0x29 }, { "tilde", 0x29 }, { "\\", 0x2B }, { "backslash", 0x2B },
            { "z", 0x2C }, { "x", 0x2D }, { "c", 0x2E }, { "v", 0x2F }, { "b", 0x30 },
            { "n", 0x31 }, { "m", 0x32 },
            { ",", 0x33 }, { "comma", 0x33 }, { ".", 0x34 }, { "period", 0x34 },
            { "/", 0x35 }, { "slash", 0x35 },
            { "space", 0x39 }, { "capslock", 0x3A },
            // Function keys
            { "f1", 0x3B }, { "f2", 0x3C }, { "f3", 0x3D }, { "f4", 0x3E },
            { "f5", 0x3F }, { "f6", 0x40 }, { "f7", 0x41 }, { "f8", 0x42 },
            { "f9", 0x43 }, { "f10", 0x44 }, { "f11", 0x57 }, { "f12", 0x58 },
            { "numlock", 0x45 }, { "scrolllock", 0x46 }, { "pause", 0xC5 },
            // Numpad
            { "numpad7", 0x47 }, { "numpad8", 0x48 }, { "numpad9", 0x49 },
            { "numpadminus", 0x4A }, { "subtract", 0x4A },
            { "numpad4", 0x4B }, { "numpad5", 0x4C }, { "numpad6", 0x4D },
            { "numpadplus", 0x4E }, { "add", 0x4E },
            { "numpad1", 0x4F }, { "numpad2", 0x50 }, { "numpad3", 0x51 },
            { "numpad0", 0x52 }, { "numpaddecimal", 0x53 }, { "numpaddot", 0x53 },
            { "numpadmultiply", 0x37 }, { "multiply", 0x37 },
            { "numpaddivide", 0xB5 }, { "divide", 0xB5 },
            { "numpadenter", 0x9C },
            // Navigation
            { "home", 0xC7 }, { "up", 0xC8 }, { "pageup", 0xC9 }, { "pgup", 0xC9 },
            { "left", 0xCB }, { "right", 0xCD }, { "end", 0xCF }, { "down", 0xD0 },
            { "pagedown", 0xD1 }, { "pgdn", 0xD1 },
            { "insert", 0xD2 }, { "ins", 0xD2 }, { "delete", 0xD3 }, { "del", 0xD3 }
        };

        auto it = kMap.find(low);
        if (it != kMap.end()) {
            return it->second;
        }

        try {
            std::size_t idx = 0;
            unsigned long parsed = std::stoul(low, &idx, 0);
            if (idx == low.size() && parsed <= 0xFF) {
                return static_cast<std::uint32_t>(parsed);
            }
        } catch (...) {
        }

        return 0;
    }

    HotkeyConfig GetHotkeyConfig()
    {
        HotkeyConfig cfg{};
        auto kv = ReadIniKeyValues();

        if (auto it = kv.find("enableprismaui"); it != kv.end()) {
            cfg.enablePrismaUI = ParseBoolValue(it->second, true);
        }
        if (auto it = kv.find("pausegameonopen"); it != kv.end()) {
            cfg.pauseGameOnOpen = ParseBoolValue(it->second, true);
        }
        if (auto it = kv.find("enableautoportrait"); it != kv.end()) {
            cfg.enableAutoPortrait = ParseBoolValue(it->second, true);
        }
        if (auto it = kv.find("enableaiautooverlay"); it != kv.end()) {
            cfg.enableAiAutoOverlay = ParseBoolValue(it->second, true);
        }

        // 1) Parse ToggleModifier first
        if (auto it = kv.find("togglemodifier"); it != kv.end()) {
            std::string modLow = ToLowerAscii(Trim(it->second));
            cfg.requireCtrl = false;
            cfg.requireAlt = false;
            cfg.requireShift = false;
            if (!modLow.empty() && modLow != "none" && modLow != "0" && modLow != "off") {
                for (const auto& tok : SplitPlus(modLow)) {
                    if (tok == "ctrl" || tok == "control") cfg.requireCtrl = true;
                    else if (tok == "alt") cfg.requireAlt = true;
                    else if (tok == "shift") cfg.requireShift = true;
                }
            }
        }

        // 2) Parse ToggleKey (also supports inline combos like "Alt+F8")
        std::string keyDisplay = "F8";
        if (auto it = kv.find("togglekey"); it != kv.end()) {
            auto parts = SplitPlus(it->second);
            if (!parts.empty()) {
                bool hasInlineMod = false;
                bool inlineCtrl = false;
                bool inlineAlt = false;
                bool inlineShift = false;
                std::string mainKeyToken;

                for (const auto& part : parts) {
                    std::string pLow = ToLowerAscii(part);
                    if (pLow == "ctrl" || pLow == "control") {
                        hasInlineMod = true;
                        inlineCtrl = true;
                    } else if (pLow == "alt") {
                        hasInlineMod = true;
                        inlineAlt = true;
                    } else if (pLow == "shift") {
                        hasInlineMod = true;
                        inlineShift = true;
                    } else {
                        mainKeyToken = part;
                    }
                }

                if (hasInlineMod) {
                    cfg.requireCtrl = inlineCtrl;
                    cfg.requireAlt = inlineAlt;
                    cfg.requireShift = inlineShift;
                }

                std::string lowKey = ToLowerAscii(mainKeyToken);
                if (lowKey == "none" || lowKey == "0" || lowKey == "off" || lowKey == "disabled") {
                    cfg.toggleScanCode = 0;
                    keyDisplay = "Disabled";
                } else {
                    std::uint32_t code = ParseKeyNameToScanCode(mainKeyToken);
                    if (code != 0) {
                        cfg.toggleScanCode = code;
                        keyDisplay = ToUpperAscii(mainKeyToken);
                    }
                }
            }
        }

        if (cfg.toggleScanCode == 0) {
            cfg.displayLabel = "Disabled";
        } else {
            std::string label;
            if (cfg.requireCtrl) label += "Ctrl+";
            if (cfg.requireAlt) label += "Alt+";
            if (cfg.requireShift) label += "Shift+";
            label += keyDisplay;
            cfg.displayLabel = std::move(label);
        }

        return cfg;
    }

    bool IsModifierStateMatched(const HotkeyConfig& cfg)
    {
        bool ctrlDown = (GetAsyncKeyState(VK_CONTROL) & 0x8000) != 0;
        bool altDown = (GetAsyncKeyState(VK_MENU) & 0x8000) != 0;
        bool shiftDown = (GetAsyncKeyState(VK_SHIFT) & 0x8000) != 0;
        return (ctrlDown == cfg.requireCtrl) &&
               (altDown == cfg.requireAlt) &&
               (shiftDown == cfg.requireShift);
    }
// ==================== [END OF PART 3 / 4] ====================
// ==================== [START OF PART 4 / 4] ====================
    void InvalidateSaveScreenshotCache()
    {
        std::lock_guard<std::mutex> lock(g_cacheMtx);
        g_saveShotCache = {};
    }

    std::string LoadPortraitDataUrl(
        const std::filesystem::path& outDir,
        const std::string& safePlayerName,
        bool* outTooLarge)
    {
        if (outTooLarge) {
            *outTooLarge = false;
        }
        if (outDir.empty()) {
            return "";
        }

        struct Candidate
        {
            std::filesystem::path path;
            const char* mime;
        };

        std::vector<Candidate> candidates;
        if (!safePlayerName.empty()) {
            candidates.push_back({ outDir / Utf8ToPath(safePlayerName + "_portrait.jpg"),  "image/jpeg" });
            candidates.push_back({ outDir / Utf8ToPath(safePlayerName + "_portrait.jpeg"), "image/jpeg" });
            candidates.push_back({ outDir / Utf8ToPath(safePlayerName + "_portrait.png"),  "image/png" });
            candidates.push_back({ outDir / Utf8ToPath(safePlayerName + "_portrait.webp"), "image/webp" });
        }
        candidates.push_back({ outDir / L"portrait.jpg",  "image/jpeg" });
        candidates.push_back({ outDir / L"portrait.jpeg", "image/jpeg" });
        candidates.push_back({ outDir / L"portrait.png",  "image/png" });
        candidates.push_back({ outDir / L"portrait.webp", "image/webp" });

        std::error_code ec;
        for (const auto& c : candidates) {
            if (!std::filesystem::exists(c.path, ec) || !std::filesystem::is_regular_file(c.path, ec)) {
                continue;
            }
            auto fsize = std::filesystem::file_size(c.path, ec);
            if (ec || fsize == 0) {
                continue;
            }
            if (fsize > kMaxPortraitBytes) {
                if (outTooLarge) {
                    *outTooLarge = true;
                }
                return "";
            }
            auto mtime = std::filesystem::last_write_time(c.path, ec);
            if (ec) {
                continue;
            }

            {
                std::lock_guard<std::mutex> lock(g_cacheMtx);
                if (g_portraitCache.path == c.path &&
                    g_portraitCache.mtime == mtime &&
                    g_portraitCache.size == fsize &&
                    !g_portraitCache.content.empty()) {
                    return g_portraitCache.content;
                }
            }

            std::ifstream ifs(c.path, std::ios::in | std::ios::binary);
            if (!ifs.is_open()) {
                return "";
            }
            std::vector<std::uint8_t> bytes(static_cast<std::size_t>(fsize));
            if (!ifs.read(reinterpret_cast<char*>(bytes.data()), static_cast<std::streamsize>(bytes.size()))) {
                return "";
            }

            std::string dataUrl = std::string("data:") + c.mime + ";base64," + Base64Encode(bytes);
            {
                std::lock_guard<std::mutex> lock(g_cacheMtx);
                g_portraitCache = { c.path, mtime, fsize, dataUrl };
            }
            return dataUrl;
        }
        return "";
    }

    std::string LoadLatestSaveScreenshotDataUrl(
        const std::filesystem::path& savesDir,
        const std::string& playerName,
        bool* outTooLarge,
        const std::string& preferredSaveName,
        bool allowFallbackScan,
        std::string* outDiagnostics)
    {
        auto setDiag = [&](const std::string& msg) {
            if (outDiagnostics) {
                *outDiagnostics = msg;
            }
        };

        if (outTooLarge) {
            *outTooLarge = false;
        }
        setDiag("");

        if (savesDir.empty()) {
            setDiag("empty-saves-dir");
            return "";
        }

        try {
            std::error_code ec;
            if (!std::filesystem::exists(savesDir, ec) || !std::filesystem::is_directory(savesDir, ec)) {
                setDiag("saves-dir-missing");
                return "";
            }

            const std::string targetPlayerKey = ToLowerAscii(Trim(playerName));
            std::filesystem::path preferredPath;

            // Priority 1: Direct lookup of active/just-saved .ess file
            if (!preferredSaveName.empty()) {
                preferredPath = BuildPreferredEssPath(savesDir, preferredSaveName);
                if (!preferredPath.empty()) {
                    std::string directDataUrl;
                    auto status = TryExtractSaveShotFromFile(preferredPath, targetPlayerKey, directDataUrl, outTooLarge);
                    const std::string prefNameUtf8 = PathToUtf8(preferredPath.filename());

                    if (status == ExtractEssStatus::Ok) {
                        setDiag("direct:" + prefNameUtf8);
                        return directDataUrl;
                    }
                    if (status == ExtractEssStatus::NameMismatch) {
                        // Immediately block fallback scan on character name mismatch
                        setDiag("blocked-name-mismatch:" + prefNameUtf8);
                        return "";
                    }
                    if (status == ExtractEssStatus::TooLarge) {
                        setDiag("direct-too-large:" + prefNameUtf8);
                        return "";
                    }
                }
            }

            // Block fallback scan for unsaved new game or when explicitly disabled
            if (!allowFallbackScan) {
                setDiag(preferredSaveName.empty() ? "skip-unsaved-newgame" : "skip-fallback-disabled");
                return "";
            }

            // Priority 2: Conditional latest-first fallback scan
            struct EssFileEntry
            {
                std::filesystem::path path;
                std::filesystem::file_time_type mtime{};
                std::uintmax_t size = 0;
            };

            std::vector<EssFileEntry> entries;
            for (const auto& dirEntry : std::filesystem::directory_iterator(savesDir, ec)) {
                if (ec) {
                    break;
                }
                std::error_code itemEc;
                if (!dirEntry.is_regular_file(itemEc) || itemEc) {
                    continue;
                }
                const auto& p = dirEntry.path();
                std::string extLow = ToLowerAscii(PathToUtf8(p.extension()));
                if (extLow != ".ess") {
                    continue;
                }
                auto fsize = dirEntry.file_size(itemEc);
                if (itemEc || fsize < 64) {
                    continue;
                }
                auto mtime = dirEntry.last_write_time(itemEc);
                if (itemEc) {
                    continue;
                }
                entries.push_back({ p, mtime, fsize });
            }

            if (entries.empty()) {
                setDiag("fallback-empty-dir");
                return "";
            }

            std::sort(entries.begin(), entries.end(), [](const EssFileEntry& a, const EssFileEntry& b) {
                return a.mtime > b.mtime;
            });

            const std::size_t scanLimit = std::min(entries.size(), kMaxEssScanCount);
            for (std::size_t i = 0; i < scanLimit; ++i) {
                const auto& cand = entries[i];
                if (!preferredPath.empty() && cand.path == preferredPath) {
                    continue;
                }

                std::string fallbackDataUrl;
                auto status = TryExtractSaveShotFromFile(cand.path, targetPlayerKey, fallbackDataUrl, outTooLarge);
                const std::string candNameUtf8 = PathToUtf8(cand.path.filename());

                if (status == ExtractEssStatus::Ok) {
                    setDiag("fallback:" + candNameUtf8);
                    return fallbackDataUrl;
                }
                if (status == ExtractEssStatus::TooLarge) {
                    setDiag("fallback-too-large:" + candNameUtf8);
                    return "";
                }
            }

            setDiag("fallback-no-match");
        } catch (...) {
            setDiag("exception");
        }
        return "";
    }

    std::string LoadAiOverrideJson(
        const std::filesystem::path& outDir,
        const std::string& safePlayerName,
        bool* outTooLarge)
    {
        if (outTooLarge) {
            *outTooLarge = false;
        }
        if (outDir.empty()) {
            return "";
        }

        std::vector<std::filesystem::path> candidates;
        if (!safePlayerName.empty()) {
            candidates.push_back(outDir / Utf8ToPath(safePlayerName + "_ai.json"));
            candidates.push_back(outDir / Utf8ToPath(safePlayerName + "_ai.txt"));
        }
        candidates.push_back(outDir / L"journal_ai.json");

        std::error_code ec;
        for (const auto& p : candidates) {
            if (!std::filesystem::exists(p, ec) || !std::filesystem::is_regular_file(p, ec)) {
                continue;
            }
            auto fsize = std::filesystem::file_size(p, ec);
            if (ec || fsize == 0) {
                continue;
            }
            if (fsize > kMaxAiJsonBytes) {
                if (outTooLarge) {
                    *outTooLarge = true;
                }
                return "";
            }
            auto mtime = std::filesystem::last_write_time(p, ec);
            if (ec) {
                continue;
            }

            {
                std::lock_guard<std::mutex> lock(g_cacheMtx);
                if (g_aiJsonCache.path == p &&
                    g_aiJsonCache.mtime == mtime &&
                    g_aiJsonCache.size == fsize) {
                    return g_aiJsonCache.content;
                }
            }

            std::ifstream ifs(p, std::ios::in | std::ios::binary);
            if (!ifs.is_open()) {
                return "";
            }
            std::string raw(static_cast<std::size_t>(fsize), '\0');
            if (!ifs.read(raw.data(), static_cast<std::streamsize>(raw.size()))) {
                return "";
            }

            std::string cleaned = ExtractJsonObjectText(std::move(raw));
            {
                std::lock_guard<std::mutex> lock(g_cacheMtx);
                g_aiJsonCache = { p, mtime, fsize, cleaned };
            }
            return cleaned;
        }
        return "";
    }

    std::unordered_map<std::string, std::string> LoadStringOverrides()
    {
        std::unordered_map<std::string, std::string> kv;
        std::filesystem::path iniPath = GetPluginDirectory() / L"SkyrimAdventureJournal_Strings.ini";
        std::ifstream ifs(iniPath, std::ios::in | std::ios::binary);
        if (!ifs.is_open()) {
            return kv;
        }

        std::string line;
        while (std::getline(ifs, line)) {
            line = StripUtf8Bom(std::move(line));
            std::string trimmed = Trim(line);
            if (trimmed.empty() || trimmed[0] == ';' || trimmed[0] == '#' || trimmed[0] == '[') {
                continue;
            }
            auto eq = trimmed.find('=');
            if (eq == std::string::npos) {
                continue;
            }
            std::string key = ToLowerAscii(Trim(trimmed.substr(0, eq)));
            std::string val = Trim(trimmed.substr(eq + 1));
            if (val.size() >= 2 && val.front() == '"' && val.back() == '"') {
                val = val.substr(1, val.size() - 2);
            }
            if (!key.empty() && !val.empty()) {
                kv[std::move(key)] = std::move(val);
            }
        }
        return kv;
    }
}
// ==================== [END OF PART 4 / 4] ====================
