---
title: "Go 中的 s[i] 和 for range"
date: 2026-12-26
path: posts/go/string-index
topic: Go
tags: [Go, 字符串]
draft: false
---

## 为什么 s[i] 是 byte？

Go 中的 string 是一串只读的字节。直接取索引，拿到的就是这个位置上的一个字节。

```go
s := "中"
fmt.Println(len(s)) // 3
fmt.Println(s[0])   // 228
```

“中”的 UTF-8 编码占 3 个字节，228 是第一个字节的十进制值。

## 为什么 for range 又是 rune？

`for range` 按 UTF-8 解码，第二个返回值是 rune。

```go
package main

import "fmt"

func main() {
    s := "Go中国"
    for i := 0; i < len(s); i++ {
        fmt.Printf("%X ", s[i])
    }
    fmt.Println()
    for i, r := range s {
        fmt.Printf("%d:%c ", i, r)
    }
}
```

输出

```text
47 6F E4 B8 AD E5 9B BD
0:G 1:o 2:中 5:国
```

注意，i 还是字节下标。“中”占了 3 个字节，所以“国”的下标是 5。
