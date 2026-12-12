export function auteursParId(users) {
  return users.reduce((a, elem) => ({ ...a, [elem.id]: elem.name }), {});
}
