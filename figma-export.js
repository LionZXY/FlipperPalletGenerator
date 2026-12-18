async function resolve(value, modeName) {
  if (value.type === "VARIABLE_ALIAS") {
    const variable = await figma.variables.getVariableByIdAsync(value.id);
    const collection = await figma.variables.getVariableCollectionByIdAsync(variable.variableCollectionId);
    const mode = collection.modes.find((it) => it.name === modeName && it.modeId in variable.valuesByMode);
    const modeId = mode ? mode.modeId : collection.defaultModeId;
    return resolve(variable.valuesByMode[modeId], modeName);
  }
  if (value.color) {
    const color = await resolve(value.color, modeName);
    return { ...color, a: color.a * value.opacity / 100 };
  }
  return { a: 1, ...value };
}

const collections = [];
for (const collection of await figma.variables.getLocalVariableCollectionsAsync()) {
  const variables = [];
  for (const id of collection.variableIds) {
    const variable = await figma.variables.getVariableByIdAsync(id);
    if (variable.resolvedType === "COLOR") variables.push(variable);
  }
  if (variables.length > 0) collections.push({ collection, variables });
}
if (collections.length !== 1) {
  throw new Error(`Expected one color collection, found: ${collections.map((it) => it.collection.name).join(", ")}`);
}

const { collection, variables } = collections[0];
const modes = Object.fromEntries(collection.modes.map((mode) => [mode.modeId, mode.name]));
const exported = [];
for (const variable of variables) {
  const resolvedValuesByMode = {};
  for (const mode of collection.modes) {
    resolvedValuesByMode[mode.modeId] = {
      resolvedValue: await resolve(variable.valuesByMode[mode.modeId], mode.name),
    };
  }
  exported.push({ name: variable.name, type: variable.resolvedType, resolvedValuesByMode });
}
return { name: collection.name, modes, variables: exported };
