---
title: Java I/O
date: 2020-10-27
path: posts/java/io
topic: Java
tags:
  - Java
draft: false
summary: 用文件复制和套接字的例子，记录字节流、字符集、缓冲区与 Selector 的用法。
---

## 一、概览

Java 的 I/O 大概可以分成以下几类：

- 磁盘操作：File
- 字节操作：InputStream 和 OutputStream
- 字符操作：Reader 和 Writer
- 对象操作：Serializable
- 网络操作：Socket
- 新的输入/输出：NIO

## 二、磁盘操作

File 类可以用于表示文件和目录的信息，但是它不表示文件的内容。

从 Java 7 开始可以用 Path 和 Files。下面用 Java 8 的 Files.walk 递归列出目录下的文件，遍历完记得关闭这个流。

```java
public static void listAllFiles(Path dir) throws IOException {
    try (Stream<Path> paths = Files.walk(dir)) {
        paths.filter(Files::isRegularFile).forEach(System.out::println);
    }
}
```

## 三、字节操作

### 实现文件复制

假设源文件和目标文件不同。文件尾的最后一批数据可能没有填满 buffer，所以读了多少就写多少。

```java
public static void copyFile(String src, String dest) throws IOException {
    try (InputStream in = new FileInputStream(src);
         OutputStream out = new FileOutputStream(dest)) {
        byte[] buffer = new byte[20 * 1024];
        int n;
        while ((n = in.read(buffer)) != -1) {
            out.write(buffer, 0, n);
        }
    }
}
```

### 装饰者模式

以 InputStream 为例。

- InputStream 是抽象组件；
- FileInputStream 是 InputStream 的子类，属于具体组件，提供了字节流的输入操作；
- FilterInputStream 属于抽象装饰者，装饰者用于装饰组件，为组件提供额外的功能。例如 BufferedInputStream 为 FileInputStream 提供缓存的功能。

`BufferedInputStream → FileInputStream → 文件`

实例化一个具有缓存功能的字节流对象时，只需要在 FileInputStream 对象上再套一层 BufferedInputStream 对象即可。

```java
try (InputStream in = new BufferedInputStream(new FileInputStream(filePath))) {
    // 从 in 读取数据
}
```

DataInputStream 装饰者提供了对更多数据类型进行输入的操作，比如 int、double 等基本类型。

## 四、字符操作

### 编码与解码

编码就是把字符转换为字节，而解码是把字节重新组合成字符。

同一个字符，换一种编码方式，占用的字节数也会变。

| 文本 | UTF-8 字节数 | UTF-16BE 字节数 | String.length() |
| --- | ---: | ---: | ---: |
| A | 1 | 2 | 1 |
| 中 | 3 | 2 | 1 |
| 😀 | 4 | 4 | 2 |

Java 的 char 表示一个 UTF-16 代码单元。最后一行只有一个码点，却要用一对 char 表示。String.length() 数的是代码单元。BE 和 LE 分别表示大端和小端，描述的是字节序。

[String 在内存里怎么存](/posts/java/basic/#概览)，和文件用什么编码是两回事。

### String 的编码方式

String 可以看成一个字符序列，可以指定一个编码方式将它编码为字节序列，也可以指定一个编码方式将一个字节序列解码为 String。

```java
String str1 = "中文";
byte[] bytes = str1.getBytes(StandardCharsets.UTF_8);
String str2 = new String(bytes, StandardCharsets.UTF_8);
System.out.println(str2);
```

无参数的 getBytes() 使用默认字符集。如果已经知道文件或网络协议用 UTF-8，就把字符集写明。

### Reader 与 Writer

不管是磁盘还是网络传输，最小的存储单元都是字节，而不是字符。但是在程序中操作的通常是字符形式的数据，因此需要提供对字符进行操作的方法。

- InputStreamReader 实现从字节流解码成字符流；
- OutputStreamWriter 实现字符流编码成为字节流。

### 实现逐行输出文本文件的内容

```java
public static void readFileContent(String filePath) throws IOException {
    try (BufferedReader reader = Files.newBufferedReader(
            Paths.get(filePath), StandardCharsets.UTF_8)) {
        String line;
        while ((line = reader.readLine()) != null) {
            System.out.println(line);
        }
    }
}
```

## 五、对象操作

### 序列化

序列化就是将一个对象转换成字节序列，方便存储和传输。

- 序列化：ObjectOutputStream.writeObject()
- 反序列化：ObjectInputStream.readObject()

不会对静态变量进行序列化，因为序列化只是保存对象的状态，静态变量属于类的状态。

### Serializable

Serializable 是标记接口。下面把自己创建的对象写到内存里，再从同一段字节中读回来。不要直接反序列化来源不可信的数据。

```java
public static void main(String[] args) throws IOException, ClassNotFoundException {

    A a1 = new A(123, "abc");
    ByteArrayOutputStream bytes = new ByteArrayOutputStream();
    try (ObjectOutputStream out = new ObjectOutputStream(bytes)) {
        out.writeObject(a1);
    }
    try (ObjectInputStream in = new ObjectInputStream(
            new ByteArrayInputStream(bytes.toByteArray()))) {
        A a2 = (A) in.readObject();
        System.out.println(a2);
    }
}

private static class A implements Serializable {

    private int x;
    private String y;

    A(int x, String y) {
        this.x = x;
        this.y = y;
    }

    @Override
    public String toString() {
        return "x = " + x + "  " + "y = " + y;
    }
}
```

### transient

默认序列化会跳过 transient 实例字段。类仍然可以在 writeObject 里显式写入需要保存的数据。

ArrayList 中存储数据的数组 elementData 是用 transient 修饰的，因为这个数组是动态扩展的，并不是所有的空间都被使用，因此就不需要所有的内容都被序列化。通过重写序列化和反序列化方法，使得可以只序列化数组中有内容的那部分数据。

```java
private transient Object[] elementData;
```

## 六、网络操作

Java 中的网络支持：

- InetAddress 表示 IP 地址。
- URL：统一资源定位符；
- Sockets：使用 TCP 协议实现网络通信；
- Datagram：使用 UDP 协议实现网络通信。

有两个问题经常放在一起问。

- 阻塞还是非阻塞？看暂时没有数据时，这次 read 调用会不会等。
- 同步还是异步？看谁发起实际的读写，怎么取得操作结果。Selector 告诉程序通道已经就绪，程序还要自己调用 read。AsynchronousSocketChannel 提交读操作后，可以用 Future 或回调取得完成结果。

连接的建立和关闭见[Java 网络编程](/posts/java/networkprogram/)。

### InetAddress

没有公有的构造函数，只能通过静态方法来创建实例。

```java
InetAddress local = InetAddress.getLoopbackAddress();
InetAddress address = InetAddress.getByAddress(new byte[]{127, 0, 0, 1});
```

### URL

可以直接从 URL 中读取字节流数据。

```java
public static void printUtf8(URL url) throws IOException {
    URLConnection connection = url.openConnection();
    connection.setConnectTimeout(3000);
    connection.setReadTimeout(5000);
    try (InputStream in = connection.getInputStream();
         BufferedReader reader = new BufferedReader(
             new InputStreamReader(in, StandardCharsets.UTF_8))) {
        String line;
        while ((line = reader.readLine()) != null) {
            System.out.println(line);
        }
    }
}
```

### Sockets

- ServerSocket：服务器端类
- Socket 表示连接的一端，服务端 accept() 返回的也是 Socket。
- 服务器和客户端通过 InputStream 和 OutputStream 进行输入输出。

### Datagram

- DatagramSocket：通信类
- DatagramPacket：数据包类

## 七、NIO

JDK 1.4 引入了 NIO。先看文件复制，再看多个连接怎么共用一个线程。

### 流与块

前面的 InputStream.read(buffer) 已经可以一次读一批字节。换成 NIO，变化在于用 Channel 读写，用 Buffer 记录这一批数据处理到了哪里。

### 通道与缓冲区

#### 1. 通道

InputStream 读，OutputStream 写。Channel 能读还是能写，取决于通道类型和打开方式。比如只读打开的 FileChannel 就不能写。

通道包括以下类型：

- FileChannel：从文件中读写数据；
- DatagramChannel：通过 UDP 读写网络中数据；
- SocketChannel：通过 TCP 读写网络中数据；
- ServerSocketChannel：可以监听新进来的 TCP 连接，对每一个新进来的连接都会创建一个 SocketChannel。

#### 2. 缓冲区

常用的通道读写方法接收 ByteBuffer。缓冲区可以在堆上分配，也可以使用直接内存。

缓冲区包括以下类型：

- ByteBuffer
- CharBuffer
- ShortBuffer
- IntBuffer
- LongBuffer
- FloatBuffer
- DoubleBuffer

### 缓冲区状态变量

- capacity 是缓冲区的容量。
- position 是下一次相对读写的位置。
- limit 是第一个不可读写的位置。剩余可用量是 `limit - position`。

假设容量为 8，一次从文件读了 3 个字节。

| 操作 | position | limit | remaining() |
| --- | ---: | ---: | ---: |
| 分配缓冲区 | 0 | 8 | 8 |
| 从文件读入 3 字节 | 3 | 8 | 5 |
| flip() | 0 | 3 | 3 |
| 写出 2 字节 | 2 | 3 | 1 |
| 再写出 1 字节 | 3 | 3 | 0 |
| clear() | 0 | 8 | 8 |

clear() 只重置位置和界限，原来的字节还在。如果只写了 2 个字节就 clear()，剩下的 1 个字节可能被下一次读取覆盖。

### 文件 NIO 实例

因此写文件时要检查 hasRemaining()。同样假设输入和输出指向不同文件。

```java
public static void fastCopy(String src, String dest) throws IOException {
    try (FileInputStream in = new FileInputStream(src);
         FileOutputStream out = new FileOutputStream(dest)) {
        FileChannel from = in.getChannel();
        FileChannel to = out.getChannel();
        ByteBuffer buffer = ByteBuffer.allocateDirect(8192);
        while (from.read(buffer) != -1) {
            buffer.flip();
            while (buffer.hasRemaining()) {
                to.write(buffer);
            }
            buffer.clear();
        }
    }
}
```

### 选择器

一个线程可以用 Selector 监听多个通道。先注册感兴趣的事件，等 select() 返回，再逐个处理就绪的通道。

能注册的是处于非阻塞模式的 SelectableChannel，例如 SocketChannel 和 ServerSocketChannel。FileChannel 不能注册到 Selector。

#### 1. 创建选择器

```java
Selector selector = Selector.open();
```

#### 2. 将通道注册到选择器上

```java
ServerSocketChannel ssChannel = ServerSocketChannel.open();
ssChannel.configureBlocking(false);
ssChannel.register(selector, SelectionKey.OP_ACCEPT);
```

刚 accept() 得到的 SocketChannel 也要单独设置为非阻塞模式。

在将通道注册到选择器上时，还需要指定要注册的具体事件，主要有以下几类：

- SelectionKey.OP_CONNECT
- SelectionKey.OP_ACCEPT
- SelectionKey.OP_READ
- SelectionKey.OP_WRITE

它们在 SelectionKey 的定义如下：

```java
public static final int OP_READ = 1 << 0;
public static final int OP_WRITE = 1 << 2;
public static final int OP_CONNECT = 1 << 3;
public static final int OP_ACCEPT = 1 << 4;
```

可以看出每个事件可以被当成一个位域，从而组成事件集整数。例如：

```java
int interestSet = SelectionKey.OP_READ | SelectionKey.OP_WRITE;
```

#### 3. 监听事件

```java
int num = selector.select();
```

select() 可以阻塞等待就绪事件。调用 wakeup() 或线程被中断时也可能返回，返回值可以为 0。

#### 4. 获取到达的事件

```java
Set<SelectionKey> keys = selector.selectedKeys();
Iterator<SelectionKey> keyIterator = keys.iterator();
while (keyIterator.hasNext()) {
    SelectionKey key = keyIterator.next();
    if (key.isAcceptable()) {
        // ...
    } else if (key.isReadable()) {
        // ...
    }
    keyIterator.remove();
}
```

每处理一个键就从 selectedKeys 集合移除它。这里移除的是本轮选中的记录，通道仍然注册在选择器上。

### 套接字 NIO 实例

客户端发一段 UTF-8 文本，发完关闭输出。服务端以流结束作为这条消息的结束标志。为了看清 read 的返回值，只处理一个连接，消息限制在 1024 字节以内。

```java
import java.io.*;
import java.net.*;
import java.nio.*;
import java.nio.channels.*;
import java.nio.charset.StandardCharsets;
import java.util.Iterator;

public class NIOServer {
    public static void main(String[] args) throws IOException {
        try (Selector selector = Selector.open();
             ServerSocketChannel server = ServerSocketChannel.open()) {
            server.bind(new InetSocketAddress("127.0.0.1", 8888));
            try (SocketChannel client = server.accept()) {
                client.configureBlocking(false);
                client.register(selector, SelectionKey.OP_READ);
                ByteBuffer data = ByteBuffer.allocate(1025);
                while (true) {
                    selector.select();
                    Iterator<SelectionKey> it = selector.selectedKeys().iterator();
                    while (it.hasNext()) {
                        SelectionKey key = it.next();
                        it.remove();
                        if (!key.isReadable()) continue;
                        int n = client.read(data);
                        if (n == -1) {
                            data.flip();
                            System.out.println(StandardCharsets.UTF_8.decode(data));
                            return;
                        }
                        if (!data.hasRemaining()) {
                            throw new IOException("消息超过 1024 字节");
                        }
                    }
                }
            }
        }
    }
}
```

这里多留了一个字节。收到恰好 1024 个字节时，还能再读一次，判断是 EOF 还是超长。读到 0 时回到 select() 等待。汉字的几个字节可能分两次到达，所以等消息收完再统一解码。

```java
import java.io.*;
import java.net.Socket;
import java.nio.charset.StandardCharsets;

public class NIOClient {
    public static void main(String[] args) throws IOException {
        try (Socket socket = new Socket("127.0.0.1", 8888)) {
            socket.getOutputStream().write("你好，Java".getBytes(StandardCharsets.UTF_8));
            socket.shutdownOutput();
        }
    }
}
```

### 内存映射文件

FileChannel.map() 可以把文件的一段映射成 MappedByteBuffer。下面把前 1024 字节映射为可读写区域。对这个区域的修改可以写回文件，需要主动请求刷盘时用 force()。是否比普通读写快，和文件大小、访问方式及缓存情况有关。

```java
MappedByteBuffer mbb = fc.map(FileChannel.MapMode.READ_WRITE, 0, 1024);
```

### 对比

逐行读文本，用 BufferedReader 就很方便。需要自己控制一批数据的读写进度时，可以用 Channel 和 Buffer。要在一个线程里等待多个网络连接就绪，再配合 Selector。

[SocketChannel.read 的返回值](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/channels/SocketChannel.html#read(java.nio.ByteBuffer))和[通常的流读取](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/io/InputStream.html#read(byte%5B%5D))要分开看。
