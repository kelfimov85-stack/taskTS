function formatId(id: number | string) : string {
    return `Id: ${id}`;
}
console.log(formatId('ABC'))
console.log(formatId('1'))

function getLength(value: string | number): number {
  if (typeof value === "string") {
    return value.length;
  }

  return Math.abs(value).toString().length;
}
console.log(getLength(-13))
console.log(getLength('ABC'))