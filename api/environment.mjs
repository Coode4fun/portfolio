export default {
    fetch(request) {
        const appLabel = process.env.APP_LABEL;

        return Response.json({
            application: appLabel ?? "Not configured",
            message: "Environment variable experiment"
        });
    }
};