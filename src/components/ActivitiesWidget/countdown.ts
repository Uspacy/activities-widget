// No imports: test/countdown.test.mjs runs this file in Node as it is

const MINUTES_IN_HOUR = 60;
const MINUTES_IN_DAY = 24 * MINUTES_IN_HOUR;

// Translation keys of the units, in the order they are shown
const UNITS = ['days', 'hours', 'minutes'] as const;

// The time to the next activity in days, hours and minutes, e.g. "1 дн 2 год 5 хв" for 1565 minutes. Units that come
// to zero are left out, so 120 minutes is "2 год" and less than an hour stays in minutes
export const formatCountdown = (totalMinutes: number, translate: (key: string) => string): string => {
	const minutes = Math.max(0, Math.floor(totalMinutes));
	const values = [Math.floor(minutes / MINUTES_IN_DAY), Math.floor((minutes % MINUTES_IN_DAY) / MINUTES_IN_HOUR), minutes % MINUTES_IN_HOUR];
	const parts = UNITS.map((unit, index) => ({ unit, value: values[index] })).filter((part) => part.value > 0);
	if (!parts.length) return `0 ${translate('minutes')}`;
	return parts.map((part) => `${part.value} ${translate(part.unit)}`).join(' ');
};
