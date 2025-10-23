document.addEventListener("DOMContentLoaded", async () => {
    const toggle = document.getElementById("toggle-extension");
    const statusText = document.getElementById("status-text");

    // Load saved state
    const { enabled } = await chrome.storage.local.get("enabled");
    toggle.checked = enabled !== false; // default: true
    updateStatus(toggle.checked);

    // Handle changes
    toggle.addEventListener("change", async () => {
        const enabled = toggle.checked;
        await chrome.storage.local.set({ enabled });
        updateStatus(enabled);

        // Enable/disable the rule set dynamically
        await chrome.declarativeNetRequest.updateEnabledRulesets({
            enableRulesetIds: enabled ? ["ruleset_1"] : [],
            disableRulesetIds: enabled ? [] : ["ruleset_1"],
        });
    });

    function updateStatus(isEnabled) {
        statusText.textContent = isEnabled
            ? "Enabled ✅"
            : "Disabled ❌";
    }
});
