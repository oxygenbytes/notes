---
title: "Go 语言的闭包"
date: 2026-12-26
path: posts/go/closure
topic: Go
tags: [Go, 闭包]
draft: false
---

闭包 = 函数 + 引用环境。

匿名函数引用了外部函数的局部变量。外部函数返回后，只要闭包还要用到这个变量，它就依然存在。是否需要分配到堆上，由编译器通过逃逸分析等来决定。

## 累加器

```go
package main

import "fmt"

func accumulator(initial int) func(int) int {
    sum := initial

    return func(x int) int {
        sum += x // 闭包修改了外部环境的变量
        return sum
    }
}

func main() {
    // 创建一个累加器，初始值为 10
    add := accumulator(10)

    fmt.Println(add(5))  // 输出 15 (10 + 5)
    fmt.Println(add(10)) // 输出 25 (15 + 10)

    // 重新创建一个累加器，它拥有独立的 sum 变量
    newAdd := accumulator(0)
    fmt.Println(newAdd(1)) // 输出 1
}
```

## 循环里的闭包

```go
package main

import "fmt"

func main() {
    var functions []func()

    for i := 0; i < 3; i++ {
        functions = append(functions, func() {
            fmt.Println(i)
        })
    }

    for _, f := range functions {
        f()
    }
}
```

Go 1.22 之前的语言版本，输出 `3 3 3`。循环结束时 i 变成了 3，所有闭包都引用同一个 i。

从 Go 1.22 开始，上面这段代码输出 `0 1 2`。这里的 i 是在 for 语句里用 `:=` 声明的，每次迭代都有自己的 i。如果在循环外声明 i，循环里用 `i = 0`，几个闭包引用的还是同一个变量。
