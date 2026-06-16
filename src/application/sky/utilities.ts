
const maxHemiIntensity: number = 0.9;
const minHemiIntensity: number = 0.3;

export abstract class SkyUtilities {
    public static calculateHemisphereLightIntensity(phi: number) {
        return minHemiIntensity +
            Math.pow(1 - (Math.abs(phi - 90) / 90), 0.25) *
            (maxHemiIntensity - minHemiIntensity);
    }
};
