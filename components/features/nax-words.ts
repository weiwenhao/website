// The words of the nax language that syntax highlighting cares about, shared by the Prism grammar of the landing page
// and the CodeMirror grammar of the playground.
export const KEYWORDS = [
  "fn", "var", "const", "type", "mod", "import", "pub", "return", "if", "else", "for", "in", "break", "continue", "match",
  "select", "catch", "throw", "errdef", "defer", "go", "as", "is", "new", "struct", "interface", "enum", "union",
  "test", "true", "false", "null", "self", "macro", "quote", "asm", "inst",
];

// The vector types of the asm mode: a lane type and a lane count, 128, 256 and 512 bits wide, and v128 / v256 / v512 for raw bits.
const LANES: [string, number][] = [
  ["i8", 1], ["u8", 1], ["i16", 2], ["u16", 2], ["i32", 4], ["u32", 4], ["i64", 8], ["u64", 8], ["f32", 4], ["f64", 8],
];
const VECTORS = [
  ...LANES.flatMap(([lane, bytes]) => [16, 32, 64].map((width) => `${lane}x${width / bytes}`)),
  "v128", "v256", "v512",
];

export const TYPES = [
  "int", "uint", "i8", "i16", "i32", "i64", "u8", "u16", "u32", "u64", "float", "f32", "f64", "bool", "string", "void",
  "any", "vec", "map", "set", "tup", "chan", "ptr", "ref", "anyptr", ...VECTORS,
];
