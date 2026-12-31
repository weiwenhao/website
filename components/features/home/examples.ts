// The hero code window. Every example was built with the current nax and its output copied from a real run.
export type Example = {
  id: string;
  file: string;
  cmd: string;
  output: string;
  code: string;
  // The playground builds one main.n or main.x and runs it for a few seconds, so only a self-contained program that ends can be tried there.
  browser?: boolean;
};

export const EXAMPLES: Example[] = [
  {
    id: "http",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "200 hello nax",
    code: `import http
import http.client
import co

fn serve():void! {
    var app = http.server()
    app.get('/hello', fn(http.request_t req, ref<http.response_t> res):void! {
        res.send('hello nax')
    })
    app.listen(8888)
}

fn main() {
    go serve()
    co.sleep(100)
    var resp = client.new().get('http://127.0.0.1:8888/hello').send()
    println(resp.status, resp.text())
}`,
  },
  {
    id: "arena",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "nax 42",
    code: `// memory comes from an arena allocator
import allocator.arena

type book_t = struct{
    string title
    int pages
}

fn main() {
    var ar = arena.init(4096)
    defer ar.deinit()

    var b = ar.new(book_t{title: 'nax', pages: 42})
    println(b.title, b.pages)
}`,
  },
  {
    id: "generics",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "30 4.000000",
    code: `type box<T> = struct {
    T value
}

#where T:addable
fn sum<T>(T a, T b):T {
    return a + b
}

fn main() {
    var b = box<int>{value: sum(10, 20)}
    println(b.value, sum(1.5, 2.5))
}`,
  },
  {
    id: "coroutine",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "result = 2",
    code: `import co

fn delay_sum(int a, int b):int {
    co.sleep(1000)

    return a + b
}

fn main() {
    var fut = go delay_sum(1, 1) // eq: future_t<int> fut = @async(delay_sum(1, 1))
    var result = fut.await()

    println('result =', result)
}`,
  },
  {
    id: "error",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "divisor cannot be zero\n1",
    code: `errdef DIVIDE_BY_ZERO 'divisor cannot be zero'

fn rem(int dividend, int divisor):int! {
    if divisor == 0 {
        throw DIVIDE_BY_ZERO
    }
    return dividend % divisor
}

fn main() {
    var result = rem(10, 0) catch e {
        println(e.msg()) // divisor cannot be zero
        1
    }
    println(result)
}`,
  },
  {
    id: "nullable",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "-1\n42",
    code: `fn main() {
    int? foo = null
    int bar = match foo {
        is int v -> v // auto assert
        is null -> -1
    }
    println(bar)

    foo = 42
    if foo is int v {
        println(v)
    }
}`,
  },
  {
    id: "match",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "three\n2",
    code: `fn main() {
    int n = 3
    match n {
        1|2 -> println('one or two')
        3 -> println('three') // here
        _ -> println('something else')
    }

    var res = match {
        (n < 0) -> 1
        _ -> 2
    }
    println(res) // 2
}`,
  },
  {
    id: "interface",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "12 14\n270 66",
    code: `type measurable = interface{
    fn perimeter():int
    fn area():int
}

type rectangle: measurable = struct{
    int width
    int height
}

fn rectangle.area(self):int {
    return self.width * self.height
}

fn rectangle.perimeter(self):int {
    return 2 * (self.width + self.height)
}

fn print_shape(measurable s) {
    println(s.area(), s.perimeter())
}

fn main() {
    var r = rectangle{width: 3, height: 4}
    print_shape(r)

    var r1 = new rectangle(width=15, height=18)
    print_shape(r1)
}`,
  },
  {
    id: "channel",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "recv msg = hello ch",
    code: `import co

fn main() {
    var ch = chan<string>.new()

    go delay_send(ch)

    select{
        ch.on_recv() -> msg {
            println('recv msg =', msg)
        }
    }
}

fn delay_send(chan<string> ch):void! {
    co.sleep(1000)
    ch.send('hello ch')
}`,
  },
  {
    id: "json",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "To Kill a Mockingbird Harper Lee",
    code: `import json

type book_t = struct{
    string title
    string author
}

fn main() {
    var str = \`{"title":"To Kill a Mockingbird","author":"Harper Lee"}\`

    var book = json.deserialize<book_t>(str)

    println(book.title, book.author) // To Kill a Mockingbird Harper Lee
}`,
  },
  {
    id: "heap",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "3 4",
    code: `// allocate on the heap, release by hand
import allocator as ac

type point_t = struct{
    int x
    int y
}

fn main() {
    ptr<point_t> p = ac.new(point_t{x: 3, y: 4})
    println(p.x, p.y)
    ac.free(p)
}`,
  },
  {
    id: "vec",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "4 12 100",
    code: `// a vec whose memory comes from an allocator
import allocator as ac

fn main() {
    var list = vec<int>.alloc(&ac.heap, 0, 3)
    defer list.deinit()

    list[0] = 12
    list.push(100)
    println(list.len(), list[0], list[3])
}`,
  },
  {
    id: "libc",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "12.000000",
    code: `// call a C function directly
import libc

fn main() {
    f64 r = libc.sqrt(144.0)
    println(r)
}`,
  },
  {
    id: "error",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "divisor cannot be zero\n1",
    code: `errdef DIVIDE_BY_ZERO 'divisor cannot be zero'

fn rem(int dividend, int divisor):int! {
    if divisor == 0 {
        throw DIVIDE_BY_ZERO
    }
    return dividend % divisor
}

fn main() {
    var result = rem(10, 0) catch e {
        println(e.msg()) // divisor cannot be zero
        1
    }
    println(result)
}`,
  },
  {
    id: "nullable",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "-1\n42",
    code: `fn main() {
    int? foo = null
    int bar = match foo {
        is int v -> v // auto assert
        is null -> -1
    }
    println(bar)

    foo = 42
    if foo is int v {
        println(v)
    }
}`,
  },
  {
    id: "match",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "three\n2",
    code: `fn main() {
    int n = 3
    match n {
        1|2 -> println('one or two')
        3 -> println('three') // here
        _ -> println('something else')
    }

    var res = match {
        (n < 0) -> 1
        _ -> 2
    }
    println(res) // 2
}`,
  },
  {
    id: "generics",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "30 4.000000",
    code: `type box<T> = struct {
    T value
}

#where T:addable
fn sum<T>(T a, T b):T {
    return a + b
}

fn main() {
    var b = box<int>{value: sum(10, 20)}
    println(b.value, sum(1.5, 2.5))
}`,
  },
  {
    id: "interface",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "12 14",
    code: `type measurable = interface{
    fn perimeter():int
    fn area():int
}

type rectangle: measurable = struct{
    int width
    int height
}

fn rectangle.area(self):int {
    return self.width * self.height
}

fn rectangle.perimeter(self):int {
    return 2 * (self.width + self.height)
}

fn print_shape(measurable s) {
    println(s.area(), s.perimeter())
}

fn main() {
    var r = rectangle{width: 3, height: 4}
    print_shape(&r) // a pointer, not a value
}`,
  },
  {
    id: "macro",
    file: "main.n",
    browser: true,
    cmd: "nax build main.n && ./main",
    output: "2 1 100",
    code: `// a macro is expanded at compile time and called with @
macro swap(ident a, ident b) -> quote {
    var tmp = $a
    $a = $b
    $b = tmp
}

fn main() {
    int a = 1
    int b = 2
    int tmp = 100
    @swap(a, b) // the tmp in the macro is not this tmp
    println(a, b, tmp)
}`,
  },
  {
    id: "macro",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "check failed\nn is too small",
    code: `// one macro with two arms, the arguments of the call pick the arm
macro check {
    (expr cond) -> quote {
        @check($cond, 'check failed')
    }
    (expr cond, expr msg) -> quote {
        if !($cond) {
            println($msg)
        }
    }
}

fn main() {
    int n = 3
    @check(n > 5)
    @check(n > 5, 'n is too small')
}`,
  },
  {
    id: "asm",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "1.000000",
    code: `import allocator.arena

type track_t = struct {
    [f32;1024] samples
    i64 len
}

asm amplify(ptr<track_t> t, i64 n) {
    i64 R0 = 0 // R0 maps directly to a physical register
loop:
    f32x16 v = VLD [t + R0 * 4]
    v = VADD v, v // v is a variable assigned a register by the compiler
    [t + R0 * 4] = VST v
    R0 = ADD R0, 16
    BLT R0, n, loop
    RET
}

fn main() {
    var ar = arena.init(8192)
    defer ar.deinit()

    var voice = ar.new(track_t{samples: [0.5; 1024], len: 1024})
    amplify(voice, voice.len)
    println(voice.samples[0]) // 1.000000
}`,
  },
  {
    id: "inst",
    file: "main.x",
    browser: true,
    cmd: "nax build main.x && ./main",
    output: "16",
    code: `#target amd64
inst ROR {
    (amd64.RAX x, imm n):(amd64.RAX r) -> {
        return [0x48, 0xc1, 0xc8, n.val as u8]
    }
    (amd64.RAX x, amd64.RCX n):(amd64.RAX r) -> {
        return [0x48, 0xd3, 0xc8]
    }
}

#target arm64
inst ROR {
    (reg64 x, imm n):(reg64 r) -> {
        u32 s = (n.val as u32) & 63
        return 0x93c00000 | (x.id << 16) | (s << 10) | (x.id << 5) | r.id
    }
    (reg64 x, reg64 n):(reg64 r) -> {
        return 0x9ac02c00 | (n.id << 16) | (x.id << 5) | r.id
    }
}

asm rotate(u64 x, u64 n):u64 {
    a = ROR x, n // the count in a register
    b = ROR a, 8 // the count as an immediate
    RET b
}

fn main() {
    println(rotate(65536, 4))
}`,
  },
  {
    id: "interop",
    file: "main.n",
    cmd: "nax build main.n && ./main",
    output: "144",
    code: `// square() is defined in calc.x
import 'calc.x'

fn main() {
    println(calc.square(12))
}`,
  },
  {
    id: "interop",
    file: "main.x",
    cmd: "nax build main.x && ./main",
    output: "5050",
    code: `// sum() is defined in util.n, so it is started with go
import 'util.n'

fn main() {
    var fu = go util.sum(100)
    var total = fu.await() catch e {
        -1
    }
    fu.deinit()
    println(total)
}`,
  },
];
