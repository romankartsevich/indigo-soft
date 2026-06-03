export function isSameObjectsValue<T extends object>(
    keys: Array<keyof T>,
    firstObject: T,
    secondObject: T,
): boolean {
    return keys.every((key) => firstObject[key] === secondObject[key]);
}
