export function checkOwnership(document, user) {
    return (
        document.createdBy &&
        document.createdBy.equals(user._id)
    );
}