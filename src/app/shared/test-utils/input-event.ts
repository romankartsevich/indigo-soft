export function inputEvent(value: string): Event {
    return { target: { value } } as unknown as Event;
}