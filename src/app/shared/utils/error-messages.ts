export function getErrorMessage(
    messages: Record<string, string>,
    errors: Record<string, boolean>,
): string | null {
    if (messages) {
        const errorMessageKey = Object.keys(errors).find((errorKey) => messages[errorKey]);

        if (errorMessageKey) {
            return messages[errorMessageKey];
        }
    }

    return null;
}
