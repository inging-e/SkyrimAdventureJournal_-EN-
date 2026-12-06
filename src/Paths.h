#pragma once

#include <cstdint>
#include <filesystem>
#include <string>
#include <unordered_map>

namespace JournalPaths
{
    struct HotkeyConfig
    {
        bool enablePrismaUI = true;
        bool pauseGameOnOpen = true;
        bool enableAutoPortrait = true;
        bool enableAiAutoOverlay = true;
        std::uint32_t toggleScanCode = 0x42; // Default: F8 (DXScanCode 0x42)
        bool requireCtrl = false;
        bool requireAlt = false;
        bool requireShift = false;
        std::string displayLabel = "F8";
    };

    std::filesystem::path GetPluginDirectory();
    std::filesystem::path GetOutputDirectory(
        const std::filesystem::path& skseLogDir = {},
        const std::string& localSavePathOverride = {});
    std::filesystem::path GetSavesDirectory(
        const std::filesystem::path& skseLogDir = {},
        const std::string& localSavePathOverride = {});
    std::filesystem::path Utf8ToPath(const std::string& utf8);
    std::string PathToUtf8(const std::filesystem::path& path);

    HotkeyConfig GetHotkeyConfig();
    bool IsModifierStateMatched(const HotkeyConfig& cfg);
    std::uint32_t ParseKeyNameToScanCode(const std::string& keyName);

    // Clear cached save screenshot (call on PreLoad / PostLoad / Save / NewGame / DeleteGame)
    void InvalidateSaveScreenshotCache();

    // Auto-load custom portrait (data:image/...;base64,...) with size cap & cache
    std::string LoadPortraitDataUrl(
        const std::filesystem::path& outDir,
        const std::string& safePlayerName,
        bool* outTooLarge = nullptr);

    // Auto-extract .ess save thumbnail as JPEG Data URL
    // Priority 1: Direct lookup of active/saved .ess file (preferredSaveName)
    // Priority 2: Conditional latest-first fallback scan (blocked on unsaved new game or name mismatch)
    std::string LoadLatestSaveScreenshotDataUrl(
        const std::filesystem::path& savesDir,
        const std::string& playerName,
        bool* outTooLarge = nullptr,
        const std::string& preferredSaveName = {},
        bool allowFallbackScan = true,
        std::string* outDiagnostics = nullptr);

    std::string LoadAiOverrideJson(
        const std::filesystem::path& outDir,
        const std::string& safePlayerName,
        bool* outTooLarge = nullptr);

    // Optional C++ string localization overrides (SkyrimAdventureJournal_Strings.ini)
    std::unordered_map<std::string, std::string> LoadStringOverrides();
}
