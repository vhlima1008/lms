window.LmsAppearance ??= (() => {
	const storageKey = "lms.appearance";
	const systemMode = window.matchMedia("(prefers-color-scheme: dark)");
	const root = document.documentElement;
	const colorKeys = ["accent", "background", "surface", "border"];
	const radiusKeys = ["button-radius", "input-radius", "card-radius"];
	const validColor = (value) => typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

	function readPreferences() {
		try {
			const saved = JSON.parse(localStorage.getItem(storageKey));
			return {mode: saved?.mode, light: {...saved?.light}, dark: {...saved?.dark}};
		} catch {
			return {light: {}, dark: {}};
		}
	}

	let preferences = readPreferences();

	function selectedMode() {
		return ["light", "dark"].includes(preferences.mode) ? preferences.mode : "system";
	}

	function resolvedMode() {
		const mode = selectedMode();
		return mode === "system" ? (systemMode.matches ? "dark" : "light") : mode;
	}

	function contrastingText(color) {
		const channels = color.slice(1).match(/../g).map((hex) => {
			const channel = parseInt(hex, 16) / 255;
			return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
		});
		const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
		return luminance > 0.179 ? "#000000" : "#ffffff";
	}

	function apply() {
		const mode = resolvedMode();
		root.setAttribute("data-bs-theme", mode);
		const palette = preferences[mode];

		for (const key of colorKeys) {
			const color = palette[key];
			const valid = validColor(color);
			root.style.setProperty("--lms-custom-" + key, valid ? color : "");
			if (key !== "border")
				root.style.setProperty("--lms-custom-on-" + key, valid ? contrastingText(color) : "");
		}
		for (const key of radiusKeys) {
			const radius = palette[key];
			root.style.setProperty("--lms-" + key, Number.isInteger(radius) && radius >= 0 && radius <= 24 ? radius + "px" : "");
		}
	}

	function populate(settings) {
		if (!settings)
			return;

		const styles = getComputedStyle(root);
		for (const control of settings.querySelectorAll("[data-appearance]")) {
			const key = control.dataset.appearance;
			if (key === "mode") {
				control.value = selectedMode();
			} else if (colorKeys.includes(key)) {
				control.value = styles.getPropertyValue("--lms-" + key).trim();
			} else {
				control.value = parseFloat(styles.getPropertyValue("--lms-" + key));
			}
		}
	}

	function save() {
		try {
			localStorage.setItem(storageKey, JSON.stringify(preferences));
		} catch {
			// Live changes still work when storage is unavailable.
		}
	}

	function bindSettings(settings) {
		if (!settings)
			return;

		populate(settings);
		settings.addEventListener("input", ({target}) => {
			const key = target.dataset.appearance;
			if (key === "mode") {
				preferences.mode = target.value;
			} else if (colorKeys.includes(key)) {
				preferences[resolvedMode()][key] = target.value;
			} else if (radiusKeys.includes(key)) {
				preferences[resolvedMode()][key] = Number(target.value);
			} else {
				return;
			}

			apply();
			save();
			if (key === "mode")
				populate(settings);
		});
		settings.querySelector("[data-appearance-reset]").addEventListener("click", () => {
			preferences = {light: {}, dark: {}};
			apply();
			save();
			populate(settings);
		});
	}

	systemMode.addEventListener("change", () => {
		if (selectedMode() === "system") {
			apply();
			populate(document.getElementById("lms-appearance-settings"));
		}
	});
	apply();
	return {bindSettings};
})();
