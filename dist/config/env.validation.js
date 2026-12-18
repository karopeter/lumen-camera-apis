export function validateEnv(config) {
    const required = ["DATABASE_URL", "JWT_SECRET", "FRONTEND_URL"];
    const missing = required.filter((key) => !config[key]);
    if (missing.length) {
        throw new Error(`Missing environment variables: ${missing.join(", ")}`);
    }
    return config;
}
//# sourceMappingURL=env.validation.js.map