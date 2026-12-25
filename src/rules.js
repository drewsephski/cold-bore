export const formats = ["1v1", "2v2", "Free-for-all"],
  mapsList = ["Northline", "Blackridge", "Afterhours", "Deadfall"];
export const rules = [
  "Elimination · first to 5",
  "Respawn · first to 15",
  "Hardcore · first to 3",
];
export const limit = (f) => (f === 0 ? 2 : 4);
export const minimum = (f) => (f === 1 ? 4 : 2);
export const valid = (v) => Number.isInteger(v) && v >= 0 && v <= 2;
export const validMap = (v) =>
  Number.isInteger(v) && v >= 0 && v < mapsList.length;
export const team = (g, id) => (g.format === 1 ? id % 2 : id);
export const rivalScore = (g, id) =>
  Math.max(...g.scores.filter((_, j) => team(g, j) !== team(g, id)));
export const winner = (g, id) => g.scores[id] >= g.goal;
export function setup(format, rule, map, names) {
  if (
    ![format, rule].every(valid) ||
    !validMap(map) ||
    names.length < minimum(format) ||
    names.length > limit(format)
  )
    throw Error("Invalid match setup");
  return { format, rule, map, names, goal: [5, 15, 3][rule] };
}
