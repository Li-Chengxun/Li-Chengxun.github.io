---
title: 算法基础课笔记
published: 2022-09-29
updated: 2023-04-29
description: 从快速排序到动态规划，按专题整理算法思路、C++ 模板和练习题。
category: 技术博客
tags: [算法学习, C++]
draft: false
---

## 基础算法

**学习方法：**

1. 上课理解思想
2. 下课把模板背过
3. 题目检验背诵效果，可以多做几遍（3~5遍）

**做题方法：**

先保证正确性，再去优化。

**注意：**

* `scanf`比`cin`快

* 边界问题背模板



### 快速排序

1. 确定分界点(假设为X)
2. 调整区间(小于等于x的在区间左边，大于x的在区间右边)
3. 递归处理左右段

例题：

[快速排序](https://www.acwing.com/problem/content/787/)

[第k个数](https://www.acwing.com/problem/content/788/)

代码模板：

```c++
/*
准备两个指针一个在左边界，一个在右边界，先移动左边界，直到遇到大于等于x的为止，然后移动右指针，直到遇到小于等于x的为止，然后交换。直到两指针相遇为止。

同样方法用在左右区间。

这里注意边界问题，因为每次交换完成后肯定会指针向内移动，所以i = l - 1, j = r + 1。
*/
void quick_sort(int q[], int l, int r)
{
    if (l >= r) return;

    int i = l - 1, j = r + 1, x = q[l + r >> 1];
    while (i < j)
    {
        do i ++ ; while (q[i] < x);
        do j -- ; while (q[j] > x);
        if (i < j) swap(q[i], q[j]);
    }
    //这里为什么用j呢，因为这里存在边界问题，这里的x取值是偏左的，如果换成i会导致左边是空集右边和原来一样的情况，想要换成i只需要把x换成q[r]，quick_sort(q, l, i - 1), quick_sort(q, i, r)即可。
    quick_sort(q, l, j), quick_sort(q, j + 1, r);
}
```



### 归并排序

例题：

[归并排序](https://www.acwing.com/problem/content/789/)

[逆序对的数量](https://www.acwing.com/problem/content/790/)

[超快速排序](https://www.acwing.com/problem/content/109/)

```c++
/*
   把数组分成两部分，两部分分别排好序之后合并
*/
void merge_sort(int q[], int l, int r)
{
    if (l >= r) return;

    int mid = l + r >> 1;
    merge_sort(q, l, mid);
    merge_sort(q, mid + 1, r);

    int k = 0, i = l, j = mid + 1;
    while (i <= mid && j <= r)
        if (q[i] <= q[j]) tmp[k ++ ] = q[i ++ ];
        else tmp[k ++ ] = q[j ++ ];

    while (i <= mid) tmp[k ++ ] = q[i ++ ];
    while (j <= r) tmp[k ++ ] = q[j ++ ];

    for (i = l, j = 0; i <= r; i ++, j ++ ) q[i] = tmp[j];
}
```

### 二分法

二分法的本质是查找到满足某一个条件的边界，下面有两个模板，一个是查找左边界，一个是查找右边界。

模板背下来。

例题：

[789. 数的范围](https://www.acwing.com/problem/content/description/791/)

[704. 二分查找](https://leetcode.cn/problems/binary-search/)(两个模板都可以做出来)

[最佳牛围栏](https://www.acwing.com/problem/content/104/)

[特殊排序](https://www.acwing.com/problem/content/115/)

```c++
//整数二分
bool check(int x) {/* ... */} // 检查x是否满足某种性质

//查找左边界
// 区间[l, r]被划分成[l, mid]和[mid + 1, r]时使用：
int bsearch_1(int l, int r)
{
    while (l < r)
    {
        int mid = l + r >> 1;
        if (check(mid)) r = mid;    // check()判断mid是否满足性质
        else l = mid + 1;
    }
    return l;
}

//查找右边界
// 区间[l, r]被划分成[l, mid - 1]和[mid, r]时使用：
int bsearch_2(int l, int r)
{
    while (l < r)
    {
        int mid = l + r + 1 >> 1;//因为向下取整，所以要加一。
        if (check(mid)) l = mid;
        else r = mid - 1;
    }
    return l;
}
```



**浮点数二分：**

例题：

[790. 数的三次方根](https://www.acwing.com/problem/content/description/792/)

```c++
//浮点数二分
bool check(double x) {/* ... */} // 检查x是否满足某种性质

double bsearch_3(double l, double r)
{
    const double eps = 1e-6;   // eps 表示精度，取决于题目对精度的要求
    while (r - l > eps)
    {
        double mid = (l + r) / 2;
        if (check(mid)) r = mid;
        else l = mid;
    }
    return l;
}
```



### 高精度加法

例题：[高精度加法](https://www.acwing.com/problem/content/793/)

```c++
//模拟人的加法
// C = A + B, A >= 0, B >= 0
vector<int> add(vector<int> &A, vector<int> &B)
{
    if (A.size() < B.size()) return add(B, A);

    vector<int> C;
    int t = 0;
    for (int i = 0; i < A.size(); i ++ )
    {
        t += A[i];
        if (i < B.size()) t += B[i];
        C.push_back(t % 10);
        t /= 10;
    }

    if (t) C.push_back(t);
    return C;
}


//压9位做法
//所谓压9位，指的是，原来的vector数组中每个位置存储一位数，现在每个位置存储九位数。

const int base = 1000000000;

vector<int> add(vector<int> &A, vector<int> &B)
{
    if (A.size() < B.size()) return add(B, A);

    vector<int> C;
    int t = 0;
    for (int i = 0; i < A.size(); i ++ )
    {
        t += A[i];
        if (i < B.size()) t += B[i];
        C.push_back(t % base);
        t /= base;
    }

    if (t) C.push_back(t);
    return C;
}
```



### 高精度减法

例题;

[高精度减法](https://www.acwing.com/problem/content/794/)

```c++
// C = A - B, 满足A >= B, A >= 0, B >= 0
vector<int> sub(vector<int> &A, vector<int> &B)
{
    vector<int> C;
    for (int i = 0, t = 0; i < A.size(); i ++ )
    {
        t = A[i] - t;
        if (i < B.size()) t -= B[i];
        C.push_back((t + 10) % 10);
        if (t < 0) t = 1;
        else t = 0;
    }

    while (C.size() > 1 && C.back() == 0) C.pop_back();
    return C;
}
```



### 高精度乘法

[高精度乘法](https://www.acwing.com/problem/content/795/)

```c++
// C = A * b, A >= 0, b >= 0
vector<int> mul(vector<int> &A, int b)
{
    vector<int> C;

    int t = 0;
    for (int i = 0; i < A.size() || t; i ++ )
    {
        if (i < A.size()) t += A[i] * b;
        C.push_back(t % 10);
        t /= 10;
    }

    while (C.size() > 1 && C.back() == 0) C.pop_back();

    return C;
}
```



### 高精度除法

[高精度除法](https://www.acwing.com/problem/content/796/)

````c++
// A / b = C ... r, A >= 0, b > 0
vector<int> div(vector<int> &A, int b, int &r)
{
    vector<int> C;
    r = 0;
    for (int i = A.size() - 1; i >= 0; i -- )
    {
        r = r * 10 + A[i];
        C.push_back(r / b);
        r %= b;
    }
    reverse(C.begin(), C.end());
    while (C.size() > 1 && C.back() == 0) C.pop_back();
    return C;
}
````

### 前缀和与差分

#### 前缀和

例题：[前缀和](https://www.acwing.com/problem/content/797/)

> 一维：
>
> S[i] = a[1] + a[2] + ... a[i]
> a[l] + ... + a[r] = S[r] - S[l - 1]
>
> 二维：
>
> `s[i][j] += s[i - 1][j] + s[i][j - 1] - s[i - 1][j  -1]`

**注意：** **下标都是从1开始。**

#### 子矩阵的和

例题：[子矩阵的和](https://www.acwing.com/problem/content/798/)

> S[i, j] = 第i行j列格子左上部分所有元素的和
> 以(x1, y1)为左上角，(x2, y2)为右下角的子矩阵的和为：
> S[x2, y2] - S[x1 - 1, y2] - S[x2, y1 - 1] + S[x1 - 1, y1 - 1]

#### 一维差分

例题;[差分](https://www.acwing.com/problem/content/799/)

> 给区间[l, r]中的每个数加上c：B[l] += c, B[r + 1] -= c
>
> 在求前缀和的时候，在[l,r]的区间内的数会被加上c，而其他的不会，一维r后面的数两个c被抵消了。

#### 差分矩阵

例题：[差分矩阵](https://www.acwing.com/problem/content/800/)

> 给以(x1, y1)为左上角，(x2, y2)为右下角的子矩阵中的所有元素加上c：
> S[x1, y1] += c, S[x2 + 1, y1] -= c, S[x1, y2 + 1] -= c, S[x2 + 1, y2 + 1] += c

### 双指针算法

例题：

[最长连续不重复子序列](https://www.acwing.com/problem/content/801/)

[数组元素的目标和](https://www.acwing.com/problem/content/description/802/)

[判断子序列](https://www.acwing.com/problem/content/description/2818/)

````c++
for (int i = 0, j = 0; i < n; i ++ )
{
    while (j < i && check(i, j)) j ++ ;

	// 具体问题的逻辑
}
````

常见问题分类：
    (1) 对于一个序列，用两个指针维护一段区间
    (2) 对于两个序列，维护某种次序，比如归并排序中合并两个有序序列的操作

### 位运算

求n的第k位数字: `n >> k & 1`。

例题：[二进制中1得个数](https://www.acwing.com/problem/content/803/)

截取一个数的二进制从右向左数第一位1之后的数：`lowbit(n) = n & -n`

使用`lowbit`操作，进行，每次`lowbit`操作截取一个数字最后一个1后面的所有位，每次减去`lowbit`得到的数字，直到数字减到0，就得到了最终1的个数.

如一个数字原码是`10001000`，他的负数表示形势是补码，就是反码+1，反码是`01110111`，加一则是`01111000`，二者按位与得到了1000。当x减去`lowbit(x)`之后就把最后一个一消去了。

### 离散化

离散化是在不改变数据相对大小的条件下，对数据进行相应的缩小。

例如：

原数据：1，999，100000，15；

处理后：1，3，4，2；

例题：

[区间和](https://www.acwing.com/problem/content/description/804/)

```c++
vector<int> alls; // 存储所有待离散化的值
sort(alls.begin(), alls.end()); // 将所有值排序
alls.erase(unique(alls.begin(), alls.end()), alls.end());   // 去掉重复元素

// 二分求出x对应的离散化的值
int find(int x) // 找到第一个大于等于x的位置
{
    int l = 0, r = alls.size() - 1;
    while (l < r)
    {
        int mid = l + r >> 1;
        if (alls[mid] >= x) r = mid;
        else l = mid + 1;
    }
    return r + 1; // 映射到1, 2, ...n
}

```

### 区间合并

例题：

[区间合并](https://www.acwing.com/problem/content/805/)

```c++
// 将所有存在交集的区间合并
void merge(vector<PII> &segs)
{
    vector<PII> res;

    sort(segs.begin(), segs.end());

    int st = -2e9, ed = -2e9;
    for (auto seg : segs)
        if (ed < seg.first)
        {
            if (st != -2e9) res.push_back({st, ed});
            st = seg.first, ed = seg.second;
        }
        else ed = max(ed, seg.second);

    if (st != -2e9) res.push_back({st, ed});

    segs = res;
}

```

## 数据结构

### 链表与邻接表

单链表

例题：[单链表](https://www.acwing.com/problem/content/828/)

```c++
//数组模拟链表
// head存储链表头，e[]存储节点的值，ne[]存储节点的next指针，idx表示当前用到了哪个节点
int head, e[N], ne[N], idx;

// 初始化
void init()
{
    head = -1;
    idx = 0;
}

// 在链表头插入一个数a
void insert(int a)
{
    e[idx] = a, ne[idx] = head, head = idx ++ ;
}
//在第k个插入的数后面插入一个数，注意第k插入的数下标是k - 1。删除的也一样。
void add(int k,int x) {
    e[idx] = x;
    ne[idx] = ne[k];
    ne[k] = idx++;
}

// 将头结点删除，需要保证头结点存在
void remove_head()
{
    head = ne[head];
}

//删除第k个插入的数
void remove(int k) {
    ne[k] = ne[ne[k]];
}
```

双链表

例题：[双链表](https://www.acwing.com/problem/content/829/)

```c++
// e[]表示节点的值，l[]表示节点的左指针，r[]表示节点的右指针，idx表示当前用到了哪个节点
int e[N], l[N], r[N], idx;

// 初始化
void init()
{
    //0是左端点，1是右端点
    r[0] = 1, l[1] = 0;
    idx = 2;
}

// 将第k个插入的节点的右边插入一个数x
void insert(int k, int x)
{
    e[idx] = x;
    l[idx] = k, r[idx] = r[k];
    l[r[k]] = idx, r[k] = idx ++ ;
}

// 删除节点a
void remove(int a)
{
    l[r[a]] = l[a];
    r[l[a]] = r[a];
}

```



### 栈与队列

**栈**

例题：

[表达式求值](https://www.acwing.com/problem/content/description/3305/)

[模拟栈](https://www.acwing.com/problem/content/830/)

```c++
// tt表示栈顶
int stk[N], tt = 0;

// 向栈顶插入一个数
stk[ ++ tt] = x;

// 从栈顶弹出一个数
tt -- ;

// 栈顶的值
stk[tt];

// 判断栈是否为空
if (tt > 0)
{

}
```

**队列**

**普通队列：**

例题：[模拟队列](https://www.acwing.com/problem/content/831/)

```c++
// hh 表示队头，tt表示队尾
int q[N], hh = 0, tt = -1;

// 向队尾插入一个数
q[ ++ tt] = x;

// 从队头弹出一个数
hh ++ ;

// 队头的值
q[hh];

// 判断队列是否为空
if (hh <= tt)
{

}
```

**循环队列**

```c++
// hh 表示队头，tt表示队尾的后一个位置
int q[N], hh = 0, tt = 0;

// 向队尾插入一个数
q[tt ++ ] = x;
if (tt == N) tt = 0;

// 从队头弹出一个数
hh ++ ;
if (hh == N) hh = 0;

// 队头的值
q[hh];

// 判断队列是否为空
if (hh != tt)
{

}
```

**单调栈**

什么是单调栈？

单调栈就是栈里面存放的数据都是有序的，所以可以分为单调递增栈和单调递减栈两种。

当我们需要通过比较相邻元素大小关系的时候就可以尝试用单调栈解决。

例题：

[单调栈](https://www.acwing.com/problem/content/832/)

[每日温度](https://leetcode.cn/problems/daily-temperatures/)

[接雨水](https://leetcode.cn/problems/trapping-rain-water/)

[柱状图中最大的矩形](https://leetcode.cn/problems/largest-rectangle-in-histogram/)

```c++
//常见模型：找出每个数左边离它最近的比它大/小的数
int tt = 0;
for (int i = 1; i <= n; i ++ )
{
    while (tt && check(stk[tt], i)) tt -- ;
    stk[ ++ tt] = i;
}
```

**单调队列**

![单调队列](/legacy/notes/fig-01.png)

[滑动窗口](https://www.acwing.com/problem/content/156/)

```c++
//常见模型：找出滑动窗口中的最大值/最小值
int hh = 0, tt = -1;
for (int i = 0; i < n; i ++ )
{
    while (hh <= tt && check_out(q[hh])) hh ++ ;  // 判断队头是否滑出窗口
    while (hh <= tt && check(q[tt], i)) tt -- ;
    q[ ++ tt] = i;
}
```

### KMP



思路：

具体可以看这篇文章：[KMP算法详解](https://zhuanlan.zhihu.com/p/83334559)

`kmp`本质上就是一个状态转移，对模式串求`next`数组，`next`数组的含义是，数组下标代表现在的状态，即现在已经匹配的前缀字符串，`next[i]`的值指的是下一个状态装移到哪，至于改转移到哪里，在给`next[i]`赋值之前已经算好了。

```c++
// s[]是长文本，p[]是模式串，n是s的长度，m是p的长度
//求模式串的Next数组：
for (int i = 2, j = 0; i <= m; i ++ )
{
    //求next数组过程
    while (j && p[i] != p[j + 1]) j = ne[j];
    if (p[i] == p[j + 1]) j ++ ;
    ne[i] = j;
}

// 匹配
for (int i = 1, j = 0; i <= n; i ++ )
{
    while (j && s[i] != p[j + 1]) j = ne[j];
    if (s[i] == p[j + 1]) j ++ ;
    if (j == m)
    {
        j = ne[j];
        // 匹配成功后的逻辑
    }
}
```

### Trie

例题:

[Trie字符串统计](https://www.acwing.com/problem/content/837/)

[最大异或对](https://www.acwing.com/problem/content/145/)

```c++
int son[N][26], cnt[N], idx;
// 0号点既是根节点，又是空节点
// son[][]存储树中每个节点的子节点
// cnt[]存储以每个节点结尾的单词数量

//解释一下idx++:这个树是从第零层开始的，但是下一层不一定是第一层

// 插入一个字符串
void insert(char *str)
{
    int p = 0;
    for (int i = 0; str[i]; i ++ )
    {
        int u = str[i] - 'a';
        if (!son[p][u]) son[p][u] = ++ idx;
        p = son[p][u];
        //把cnt[p] ++放这里就可以统计含有某个前缀的字符串数
    }
    cnt[p] ++ ;
}

// 查询字符串出现的次数
int query(char *str)
{
    int p = 0;
    for (int i = 0; str[i]; i ++ )
    {
        int u = str[i] - 'a';
        if (!son[p][u]) return 0;
        p = son[p][u];
    }
    return cnt[p];
}
```

### 并查集

什么是并查集？

字面意思来说就是，合**并**和**查**询都很方便的**集**合。

p[i]的意思是，值为i的头结点为p[i]。头结点的头结点是自己。

这样通过判断他们的头结点是不是同一个，就可以查询两个数是不是在一个集合。合并是将其中一个头结点的头结点更新为另一个集合的头结点，然后更新集合的头结点。

在操作并查集的时候，可以维护一些数据。

例题：

[合并集合](https://www.acwing.com/problem/content/838/)

[连通块中点的数量](https://www.acwing.com/problem/content/839/)

[食物链](https://www.acwing.com/problem/content/242/)

[危险程度](https://www.acwing.com/problem/content/4796/)（重点学习如何求连通块数量）

```c++
//(1)朴素并查集：

    int p[N]; //存储每个点的祖宗节点

    // 返回x的祖宗节点
    int find(int x)
    {
        if (p[x] != x) p[x] = find(p[x]);
        return p[x];
    }

    // 初始化，假定节点编号是1~n，注意下标从1开始。
    for (int i = 1; i <= n; i ++ ) p[i] = i;

    // 合并a和b所在的两个集合：
    p[find(a)] = find(b);


//(2)维护size的并查集：

    int p[N], size[N];
    //p[]存储每个点的祖宗节点, size[]只有祖宗节点的有意义，表示祖宗节点所在集合中的点的数量

    // 返回x的祖宗节点
    int find(int x)
    {
        if (p[x] != x) p[x] = find(p[x]);
        return p[x];
    }

    // 初始化，假定节点编号是1~n
    for (int i = 1; i <= n; i ++ )
    {
        p[i] = i;
        size[i] = 1;
    }

    // 合并a和b所在的两个集合：
    size[find(b)] += size[find(a)];
    p[find(a)] = find(b);


//(3)维护到祖宗节点距离的并查集：

    int p[N], d[N];
    //p[]存储每个点的祖宗节点, d[x]存储x到p[x]的距离

    // 返回x的祖宗节点
    int find(int x)
    {
        if (p[x] != x)
        {
            int u = find(p[x]);
            d[x] += d[p[x]];
            p[x] = u;
        }
        return p[x];
    }

    // 初始化，假定节点编号是1~n
    for (int i = 1; i <= n; i ++ )
    {
        p[i] = i;
        d[i] = 0;
    }

    // 合并a和b所在的两个集合：
    p[find(a)] = find(b);//合并
    d[find(a)] = distance; // 根据具体问题，初始化find(a)的偏移量
```



### 堆

堆是一种二叉树，分为大根堆和小根堆。

小根堆指的是对于任意一个父结点来说，其子结点的值都大于这个父节点。同理，大根堆就是说，其子节点的值都小于这个父节点。

```c++
// h[N]存储堆中的值, h[1]是堆顶，x的左儿子是2x, 右儿子是2x + 1
// ph[k]存储第k个插入的点在堆中的位置
// hp[k]存储堆中下标是k的点是第几个插入的
int h[N], ph[N], hp[N], size;

// 交换两个点，及其映射关系
void heap_swap(int a, int b)
{
    swap(ph[hp[a]],ph[hp[b]]);
    swap(hp[a], hp[b]);
    swap(h[a], h[b]);
}

void down(int u)
{
    int t = u;
    if (u * 2 <= size && h[u * 2] < h[t]) t = u * 2;
    if (u * 2 + 1 <= size && h[u * 2 + 1] < h[t]) t = u * 2 + 1;
    if (u != t)
    {
        heap_swap(u, t);
        down(t);
    }
}

void up(int u)
{
    while (u / 2 && h[u] < h[u / 2])
    {
        heap_swap(u, u / 2);
        u >>= 1;
    }
}

// O(n)建堆
for (int i = n / 2; i; i -- ) down(i);
```



### 哈希表

哈希表是根据`Key - value`而直接进行访问的数据结构。

如果两个key相同就会产生哈希冲突，解决哈希冲突有两种方法，一个是拉链法，一个是开放寻址法。

一般哈希表

```c++
//(1) 拉链法
    int h[N], e[N], ne[N], idx;

    // 向哈希表中插入一个数
    void insert(int x)
    {
        int k = (x % N + N) % N;
        e[idx] = x;
        ne[idx] = h[k];
        h[k] = idx ++ ;
    }

    // 在哈希表中查询某个数是否存在
    bool find(int x)
    {
        int k = (x % N + N) % N;//防止负数
        for (int i = h[k]; i != -1; i = ne[i])
            if (e[i] == x)
                return true;

        return false;
    }

//(2) 开放寻址法
    int h[N];//N一般表示数据个数的二到三倍即可
	const int null = 0x3f3f3f3f;

    // 如果x在哈希表中，返回x的下标；如果x不在哈希表中，返回x应该插入的位置
    int find(int x)
    {
        int t = (x % N + N) % N;
        while (h[t] != null && h[t] != x)
        {
            t ++ ;
            if (t == N) t = 0;
        }
        return t;
    }

	//数组初始化
	memset(h, 0x3f, sizeof h);

```



字符串哈希

```c++
//核心思想：将字符串看成P进制数，P的经验值是131或13331，取这两个值的冲突概率低
//小技巧：取模的数用2^64，这样直接用unsigned long long存储，溢出的结果就是取模的结果

typedef unsigned long long ULL;
ULL h[N], p[N]; // h[k]存储字符串前k个字母的哈希值, p[k]存储 P^k mod 2^64

// 初始化
p[0] = 1;
for (int i = 1; i <= n; i ++ )
{
    h[i] = h[i - 1] * P + str[i];
    p[i] = p[i - 1] * P;
}

// 计算子串 str[l ~ r] 的哈希值
ULL get(int l, int r)
{
    return h[r] - h[l - 1] * p[r - l + 1];
}
```



不要用`scanf()`读取字符，有的数据会有额外的空格，很坑。`scanf()`会自动忽略掉空格和换。

## 搜索与图论

### `DFS`和`BFS`

DFS用的还是栈(递归)。看看[排列数字](https://www.acwing.com/problem/content/description/844/)dfs理解一下思想，背一下板子。

BFS用的是队列。看看[树的层序遍历](https://leetcode.cn/problems/binary-tree-level-order-traversal/submissions/)理解一下。

**dfs框架**

```c++
void dfs(int u){
    st[u]=true; // 标记一下，记录为已经被搜索过了，下面进行搜索过程
    for(int i=h[u];i!=-1;i=ne[i]){
        int j=e[i];
        if(!st[j]) {
            dfs(j);
        }
    }
}
```

### 树与图的存储

稠密图用邻接矩阵，稀疏图 用邻接表。

如果想存储入度出度的信息的话，直接开一个数组即可。

(1) 邻接矩阵：`g[a][b]` 存储边a->b

(2) 邻接表：

```c++
// 对于每个点k，开一个单链表，存储k所有可以走到的点。h[k]存储这个单链表的头结点
int h[N], e[N], ne[N], idx;

// 添加一条边a->b
void add(int a, int b)
{
    e[idx] = b, ne[idx] = h[a], h[a] = idx ++ ;
}

// 初始化
idx = 0;
memset(h, -1, sizeof h);
```

### 树与图的深搜与宽搜

时间复杂度 O(n+m), n 表示点数，m 表示边数

(1) 深度优先遍历

```c++
int dfs(int u)
{
    st[u] = true; // st[u] 表示点u已经被遍历过

    for (int i = h[u]; i != -1; i = ne[i])
    {
        int j = e[i];
        if (!st[j]) dfs(j);
    }
}
```

(2) 宽度优先遍历

```c++
queue<int> q;
st[1] = true; // 表示1号点已经被遍历过
q.push(1);

while (q.size())
{
    int t = q.front();
    q.pop();

    for (int i = h[t]; i != -1; i = ne[i])
    {
        int j = e[i];
        if (!st[j])
        {
            st[j] = true; // 表示点j已经被遍历过
            q.push(j);
        }
    }
}
```

### 拓补排序

拓补排序指的是，找到一个出度为零的点，把这个点处理之后，指向他的点出度都减一，以此类推，最后如果所有数都处理了，那么就存在拓扑排序。

例题：[207.课程表](https://leetcode.cn/problems/course-schedule/)

时间复杂度 O(n+m), n表示点数，m 表示边数

```c++
bool topsort()
{
    int hh = 0, tt = -1;

    // d[i] 存储点i的入度
    for (int i = 1; i <= n; i ++ )
        if (!d[i])
            q[ ++ tt] = i;

    while (hh <= tt)
    {
        int t = q[hh ++ ];

        for (int i = h[t]; i != -1; i = ne[i])
        {
            int j = e[i];
            if (-- d[j] == 0)
                q[ ++ tt] = j;
        }
    }

    // 如果所有点都入队了，说明存在拓扑序列；否则不存在拓扑序列。
    return tt == n - 1;
}
```

### 最短路

**不要硬背模板，把思路说出来！！！**多默写几遍。

最短路问题可以分为几大类;

![最短路](/legacy/notes/fig-02.jpg)

#### Dijkstra算法

朴素`Dijkstra`算法---[模板题](https://www.acwing.com/problem/content/851/)

时间复杂是 `O(n2+m)`, n 表示点数，m 表示边数



![迪杰斯特拉算法](/legacy/notes/fig-03.png)



思路：

1. dist[1] = 0,dist[i] = 正无穷
2. 遍历每一个点，如果t不在s中，(s指的是已经确定最短距离的点)，那么把t放入到s中，用t更新相邻点的距离。

```c++
int g[N][N];  // 存储每条边
int dist[N];  // 存储1号点到每个点的最短距离
bool st[N];   // 存储每个点的最短路是否已经确定

// 求1号点到n号点的最短路，如果不存在则返回-1
int dijkstra()
{
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0;

    for (int i = 0; i < n - 1; i ++ )
    {
        int t = -1;     // 在还未确定最短路的点中，寻找距离最小的点
        for (int j = 1; j <= n; j ++ )
            if (!st[j] && (t == -1 || dist[t] > dist[j]))
                t = j;

        // 用t更新其他点的距离
        for (int j = 1; j <= n; j ++ )
            dist[j] = min(dist[j], dist[t] + g[t][j]);

        st[t] = true;
    }

    if (dist[n] == 0x3f3f3f3f) return -1;//如果距离是正无穷说明两个点不连通。
    return dist[n];
}
```



堆优化版`Dijkstra` —— [模板题](https://www.acwing.com/problem/content/852/)
时间复杂度 `O(mlogn)`, n 表示点数，m 表示边数

思路：

堆优化就是用小根堆取出已经确定最小距离的点中距离最小的点。

```c++
typedef pair<int, int> PII;

int n;      // 点的数量
int h[N], w[N], e[N], ne[N], idx;       // 邻接表存储所有边
int dist[N];        // 存储所有点到1号点的距离
bool st[N];     // 存储每个点的最短距离是否已确定

// 求1号点到n号点的最短距离，如果不存在，则返回-1
int dijkstra()
{
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0;
    priority_queue<PII, vector<PII>, greater<PII>> heap;
    heap.push({0, 1});      // first存储距离，second存储节点编号

    while (heap.size())
    {
        auto t = heap.top();
        heap.pop();

        int ver = t.second, distance = t.first;

        if (st[ver]) continue;
        st[ver] = true;

        //更新周围的点
        for (int i = h[ver]; i != -1; i = ne[i])
        {
            int j = e[i];
            if (dist[j] > distance + w[i])
            {
                dist[j] = distance + w[i];
                heap.push({dist[j], j});
            }
        }
    }

    if (dist[n] == 0x3f3f3f3f) return -1;
    return dist[n];
}
```

#### Bellman-Ford算法 

**一般方法：**

 时间复杂度 O(nm), n 表示点数，m 表示边数
注意加上**备份数组**

![bellman](/legacy/notes/fig-04.png)

[模板题](https://www.acwing.com/problem/content/855/)。

思路：

1. 循环n次，意思是最多经过n条边。
2. 遍历所有边a,b,w，求dist[b] = min(dist[b],backup[a] + w);

```c++
//三角不等式:dist[b] <= dist[a] + w
int n, m;       // n表示点数，m表示边数
int dist[N];        // dist[x]存储1到x的最短路距离
int backup[N];      //备份数组
struct Edge     // 边，a表示出点，b表示入点，w表示边的权重
{
    int a, b, w;
}edges[M];

// 求1到n的最短路距离，如果无法从1走到n，则返回-1。
int bellman_ford()
{
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0;

    // 如果第n次迭代仍然会松弛三角不等式，就说明存在一条长度是n+1的最短路径，由抽屉原理，路径中至少存在两个相同的点，说明图中存在负权回路。
    for (int i = 0; i < n; i ++ )//最多不经过n条边
    {
        memcpy(backup,dist,sizeof dist);
        for (int j = 0; j < m; j ++ )//遍历所有边
        {
            int a = edge[j].a,b = edge[j].b,w = edge[j].w;
            dist[b] = min(dist[b],backup[a] + w);//松弛操作
        }
    }

    if (dist[n] > 0x3f3f3f3f / 2) return -1;
    return dist[n];
}
```

#### **`spfa` 算法（队列优化的Bellman-Ford算法）：** 

[模板题](https://www.acwing.com/problem/content/853/)

时间复杂度 平均情况下 O(m)，最坏情况下 O(nm)O(nm), nn 表示点数，mm 表示边数

```c++
int n;      // 总点数
int h[N], w[N], e[N], ne[N], idx;       // 邻接表存储所有边
int dist[N];        // 存储每个点到1号点的最短距离
bool st[N];     // 存储每个点是否在队列中

// 求1号点到n号点的最短路距离，如果从1号点无法走到n号点则返回-1
int spfa()
{
    memset(dist, 0x3f, sizeof dist);
    dist[1] = 0;

    queue<int> q;
    q.push(1);
    st[1] = true;

    while (q.size())
    {
        auto t = q.front();
        q.pop();

        st[t] = false;

        for (int i = h[t]; i != -1; i = ne[i])
        {
            int j = e[i];
            if (dist[j] > dist[t] + w[i])
            {
                dist[j] = dist[t] + w[i];
                if (!st[j])     // 如果队列中已存在j，则不需要将j重复插入
                {
                    q.push(j);
                    st[j] = true;
                }
            }
        }
    }

    if (dist[n] == 0x3f3f3f3f) return -1;
    return dist[n];
}
```

`spfa`判断图中是否存在负环 —— [模板题](https://www.acwing.com/problem/content/854/)

时间复杂度是 O(nm), n 表示点数，m 表示边数

思路：

在计算过程中如果发现某次经过的边数大于等于n，即存在的点数大于等于`n + 1`，那么说明存在负环。

```c++
int n;      // 总点数
int h[N], w[N], e[N], ne[N], idx;       // 邻接表存储所有边
int dist[N], cnt[N];        // dist[x]存储1号点到x的最短距离，cnt[x]存储1到x的最短路中经过的点数
bool st[N];     // 存储每个点是否在队列中

// 如果存在负环，则返回true，否则返回false。
bool spfa()
{
    // 不需要初始化dist数组
    // 原理：如果某条最短路径上有n个点（除了自己），那么加上自己之后一共有n+1个点，由抽屉原理一定有两个点相同，所以存在环。

    queue<int> q;
    for (int i = 1; i <= n; i ++ )
    {
        q.push(i);
        st[i] = true;
    }

    while (q.size())
    {
        auto t = q.front();
        q.pop();

        st[t] = false;

        for (int i = h[t]; i != -1; i = ne[i])
        {
            int j = e[i];
            if (dist[j] > dist[t] + w[i])
            {
                dist[j] = dist[t] + w[i];
                cnt[j] = cnt[t] + 1;
                if (cnt[j] >= n) return true;       // 如果从1号点到x的最短路中包含至少n个点（不包括自己），则说明存在环
                if (!st[j])
                {
                    q.push(j);
                    st[j] = true;
                }
            }
        }
    }

    return false;
}
```

#### `floyd`算法 

例题：

[399. 除法求值](https://leetcode.cn/problems/evaluate-division/)

时间复杂度是 O(n3)O(n3), n 表示点数

注意i,j,k的顺序。`d[i][j]`表示i到j的最小距离。

```c++
//初始化：
    for (int i = 1; i <= n; i ++ )
        for (int j = 1; j <= n; j ++ )
            if (i == j) d[i][j] = 0;
            else d[i][j] = INF;

// 算法结束后，d[a][b]表示a到b的最短距离
void floyd()
{
    for (int k = 1; k <= n; k ++ )
        for (int i = 1; i <= n; i ++ )
            for (int j = 1; j <= n; j ++ )
                d[i][j] = min(d[i][j], d[i][k] + d[k][j]);
}
```



总体框架如图：

![图示](/legacy/notes/fig-05.jpg)

### 最小生成树

最小生成树有两种算法，分别是`Prim`和`Kruskal`

稠密图采用朴素版Prim，稀疏图用`Kruskal`,堆优化版的Prim用得不多



朴素版prim算法 —— [模板题](https://www.acwing.com/problem/content/860/)

时间复杂度是 `O(n2+m)`, n 表示点数，m 表示边数

思路：

1. 遍历每个点，找到集合外距离集合最近的点，t。
2. 用t更新其他点到集合的距离，然后把t加到集合当中。

```c++
int n;      // n表示点数
int g[N][N];        // 邻接矩阵，存储所有边
int dist[N];        // 存储其他点到当前最小生成树的距离
bool st[N];     // 存储每个点是否已经在生成树中


// 如果图不连通，则返回INF(值是0x3f3f3f3f), 否则返回最小生成树的树边权重之和
int prim()
{
    memset(dist, 0x3f, sizeof dist);

    int res = 0;
    for (int i = 0; i < n; i ++ )
    {
        int t = -1;
        for (int j = 1; j <= n; j ++ )
            if (!st[j] && (t == -1 || dist[t] > dist[j]))//寻找不在集合中(!st[j])且距离最小的点
                t = j;

        if (i && dist[t] == INF) return INF;

        if (i) res += dist[t];
        st[t] = true;

        //更新集合外点到集合的距离
        for (int j = 1; j <= n; j ++ ) 
            dist[j] = min(dist[j], g[t][j]);//这个地方可以和迪杰斯特拉比较，就会明白他们的差别。
    }
    return res;
}
```



**Kruskal算法** —— [模板题](https://www.acwing.com/problem/content/861/)

[1584. 连接所有点的最小费用](https://leetcode.cn/problems/min-cost-to-connect-all-points/submissions/)

时间复杂度是 `O(mlogm)` , n 表示点数，m 表示边数

思路：

1. 将所有边按照权重大小排序。`O(mlogm)`
2. 枚举每条边a,b，权重为c。如果a,b不连通，将这条边也加入到集合当中。`O(m)`

```c++
int n, m;       // n是点数，m是边数
int p[N];       // 并查集的父节点数组

struct Edge     // 存储边
{
    int a, b, w;

    bool operator< (const Edge &W)const
    {
        return w < W.w;
    }
}edges[M];

int find(int x)     // 并查集核心操作
{
    if (p[x] != x) p[x] = find(p[x]);
    return p[x];
}

int kruskal()
{
    sort(edges, edges + m);

    for (int i = 1; i <= n; i ++ ) p[i] = i;    // 初始化并查集

    int res = 0, cnt = 0;
    for (int i = 0; i < m; i ++ )
    {
        int a = edges[i].a, b = edges[i].b, w = edges[i].w;

        a = find(a), b = find(b);
        if (a != b)     // 如果两个连通块不连通，则将这两个连通块合并
        {
            p[a] = b;
            res += w;
            cnt ++ ;
        }
    }

    if (cnt < n - 1) return INF;
    return res;
}
```



### 二分图

二分图就是把一个图的点集分成两部分，只有集合之间有边，集合内部没有边。

判断是不是二分图：图中不含奇数环。



二分图有两种算法，分别是染色法和匈牙利算法。

**染色法判别二分图** —— [模板题](https://www.acwing.com/problem/content/862/)

[关押罪犯](https://www.acwing.com/problem/content/259/)

时间复杂度是 `O(n+m)` `O(n+m)`, n 表示点数，m 表示边数

```c++
int n;      // n表示点数
int h[N], e[M], ne[M], idx;     // 邻接表存储图
int color[N];       // 表示每个点的颜色，-1表示未染色，0表示白色，1表示黑色

// 参数：u表示当前节点，c表示当前点的颜色
bool dfs(int u, int c)
{
    color[u] = c;
    for (int i = h[u]; i != -1; i = ne[i])
    {
        int j = e[i];
        if (color[j] == -1)
        {
            if (!dfs(j, !c)) return false;
        }
        else if (color[j] == c) return false;
    }

    return true;
}

bool check()
{
    memset(color, -1, sizeof color);
    bool flag = true;
    for (int i = 1; i <= n; i ++ )
        if (color[i] == -1)
            if (!dfs(i, 0))
            {
                flag = false;
                break;
            }
    return flag;
}
```



**匈牙利算法** —— [模板题](https://www.acwing.com/problem/content/863/)



**人大多数都是在后悔错过，不是做错。**

**当时你穷尽所有方法都做不到的时候再去难过。**

思路：

想想y总举的例子就好理解了。

时间复杂度是 O(nm), n 表示点数，m 表示边数

```c++
int n1, n2;     // n1表示第一个集合中的点数，n2表示第二个集合中的点数
int h[N], e[M], ne[M], idx;     // 邻接表存储所有边，匈牙利算法中只会用到从第一个集合指向第二个集合的边，所以这里只用存一个方向的边
int match[N];       // 存储第二个集合中的每个点当前匹配的第一个集合中的点是哪个
bool st[N];     // 表示第二个集合中的每个点是否已经被遍历过

bool find(int x)
{
    for (int i = h[x]; i != -1; i = ne[i])
    {
        int j = e[i];
        if (!st[j])
        {
            st[j] = true;
            if (match[j] == 0 || find(match[j]))//如果没有匹配，或者已经匹配了但是可以给他找到下家。
            {
                match[j] = x;
                return true;
            }
        }
    }

    return false;
}

// 求最大匹配数，依次枚举第一个集合中的每个点能否匹配第二个集合中的点
int res = 0;
for (int i = 1; i <= n1; i ++ )
{
    memset(st, false, sizeof st);
    if (find(i)) res ++ ;
}
```

## 搜索常用模型

### BFS之Flood Fill算法

<!-- ![Flood Fill](/legacy/notes/flood-fill.png) -->

> **洪水填充(Flood fill)算法**：从一个起始节点开始把附近与其连通的节点提取出或填充成不同颜色颜色，直到封闭区域内的所有节点都被处理过为止，是从一个区域中提取若干个连通的点与其他相邻区域区分开(或分别染成不同颜色)的经典算法。因为其思路类似洪水从一个区域扩散到所有能到达的区域而得名。

例题：

* [池塘计数](https://www.acwing.com/problem/content/1099/)
* [城堡问题](https://www.acwing.com/problem/content/1100/)（根据二进制判断是否可以连通）
* [山峰和山谷](https://www.acwing.com/problem/content/1108/)

### BFS之最短路模型

这个最短路求的其实就是边权大于零且相等的这么一个图，我们遇到的一般都是方格问题。

例题：

* [迷宫问题]()
* [武士风度的牛](https://www.acwing.com/problem/content/190/)
* [抓住那头牛](https://www.acwing.com/problem/content/1102/)

### BFS中的多源BFS-双端队列BFS

* 多源BFS----[矩阵距离](https://www.acwing.com/activity/content/problem/content/1474)
* 最小步数模型----[魔板](https://www.acwing.com/activity/content/problem/content/1475/)
* 双端队列BFS----[电路维修](https://www.acwing.com/activity/content/problem/content/1476/)

### 双向广搜和A-star

双向广搜一般可以用来优化最小步数模型

在最小步数模型中，一般都是指数级别的增加，如果采用双向广搜，末尾端就可以指数减小。

* 双向广搜----[字符串变换](https://www.acwing.com/activity/content/problem/content/1477/)
* A-star---[第K短路](https://www.acwing.com/activity/content/problem/content/1477/)[八数码](https://www.acwing.com/activity/content/problem/content/1479/)

### DFS的连通性与搜索顺序

* DFS之连通性模型
* DFS之搜索顺序

### DFS之剪枝与优化

优化思路：

1. 优化搜索顺序：大部分人情况下，我们应该优先搜索分值较少的节点
2. 排除等效冗余
3. 可行性剪枝
4. 最优性剪枝
5. 记忆化搜索（DP）

## 图论

### 单源最短路的建图方式



## 数学知识

### 质数

**定义：**质数在大于1的整数中，如果只包含1和本身这两个约数，就被称为质数，或者叫素数。

**试除法判定质数 —— [模板题](https://www.acwing.com/problem/content/868/)** `O(sqrt(n))`

```c++
bool is_prime(int x)
{
    if (x < 2) return false;
    for (int i = 2; i <= x / i; i ++ )
        if (x % i == 0)
            return false;
    return true;
}
```

**试除法分解质因数** —— [模板题](https://www.acwing.com/problem/content/869/)

```c++
void divide(int x)
{
    for (int i = 2; i <= x / i; i ++ )
        if (x % i == 0)
        {
            int s = 0;
            while (x % i == 0) x /= i, s ++ ;
            cout << i << ' ' << s << endl;
        }
    if (x > 1) cout << x << ' ' << 1 << endl;
    cout << endl;
}
```

**朴素筛法求素数** —— [模板题](https://www.acwing.com/problem/content/870/)

```c++
//从前面枚举数，把这个数的倍数的数都删了。
int primes[N], cnt;     // primes[]存储所有素数
bool st[N];         // st[x]存储x是否被筛掉

void get_primes(int n)
{
    for (int i = 2; i <= n; i ++ )
    {
        if (st[i]) continue;
        primes[cnt ++ ] = i;
        for (int j = i + i; j <= n; j += i)
            st[j] = true;
    }
}
```

**线性筛法求素数** —— [模板题](https://www.acwing.com/problem/content/870/)

```c++
//从前枚举数，把这个数乘以所有素数的数筛掉
int primes[N], cnt;     // primes[]存储所有素数
bool st[N];         // st[x]存储x是否被筛掉

void get_primes(int n)
{
    for (int i = 2; i <= n; i ++ )
    {
        if (!st[i]) primes[cnt ++ ] = i;
        for (int j = 0; primes[j] <= n / i; j ++ )
        {
            st[primes[j] * i] = true;
            if (i % primes[j] == 0) break;
        }
    }
}
```

### 约数

**试除法求所有约数** —— [模板题](https://www.acwing.com/problem/content/871/)

```c++
vector<int> get_divisors(int x)
{
    vector<int> res;
    for (int i = 1; i <= x / i; i ++ )
        if (x % i == 0)
        {
            res.push_back(i);
            if (i != x / i) res.push_back(x / i);
        }
    sort(res.begin(), res.end());
    return res;
}
```

**约数个数和约数之和** —— [模板题](https://www.acwing.com/problem/content/872/)[模板题2](https://www.acwing.com/problem/content/873/)

```c++
如果 N = p1^c1 * p2^c2 * ... *pk^ck//pi是质数，ci是pi的次数
约数个数： (c1 + 1) * (c2 + 1) * ... * (ck + 1)//算数基本定理
约数之和： (p1^0 + p1^1 + ... + p1^c1) * ... * (pk^0 + pk^1 + ... + pk^ck)
```

**欧几里得算法（辗转相除法）** —— [模板题](https://www.acwing.com/problem/content/874/)

```c++
/*
什么是辗转相除法（GCD）呢？
例如，我们求24和60的最大公约数，假设最大公约数为m，所以24和60都可以被m整除，60可以表示为24+36，所以36也可以被m整除，所以问题就转化为求24和36的最大公约数，而36可以表示为24+12，以此类推，知道其中一个为0为止。
*/
int gcd(int a, int b)
{
    return b ? gcd(b, a % b) : a;
}
```

### 欧拉函数

> a≡b(modn)表示a与b对模n同余。
>
> “≡”是数论中表示同余的符号。

应用：欧拉定理。

> 对任意两个正整数 a , n .若两者素质，则：a^φ(n)^ ≡ 1(mod n) 。
>
> 注：作为对比，费马小定理（a^p−1^ ≡ 1(mod p) ,实际上就是欧拉公式的特殊情况。

**求欧拉函数** —— [模板题](https://www.acwing.com/problem/content/875/)

欧拉函数定义：

![欧拉函数](/legacy/notes/fig-06.png)

> 互质指的是两个数的公约数只有1。

```c++
int phi(int x)
{
    int res = x;
    for (int i = 2; i <= x / i; i ++ )
        if (x % i == 0)
        {
            res = res / i * (i - 1);
            while (x % i == 0) x /= i;
        }
    if (x > 1) res = res / x * (x - 1);

    return res;
}
```

**筛法求欧拉函数** —— [模板题](https://www.acwing.com/problem/content/876/)

思路：

考虑三种情况：

* 当i是质数时，i的欧拉函数值为`phi[i] = i - 1`。
* phi[j]是i的质因子时，`phi[i*primes[j]] = phi[i]*primes[j]`。
* phi[j]不是i的质因子时，`phi[i*primes[j]] = phi[i]*(primes[j] - 1)`。

> 证明：
>
> 对于第一种情况:
>
> 质数p除了1以外的因数只有p，故1至p的整数只有p与p不互质，所以为`phi[i] = i - 1`
>
> 对于第二种情况：
>
> `phi[i] = i*(1 - 1/p1)(1 - 1/p2)....`
>
> `phi[primes[j]*i] = p[j]*i(1 - 1/p1)(1 - 1/p2)....`	
>
> 可以看出后半部分相同，所以可得：
>
> `phi[i*primes[j]] = phi[i]*primes[j]`
>
> 对于第三种情况：
>
> `phi[i] = i*(1 - 1/p1)(1 - 1/p2)....`
>
> `phi[primes[j]*i] = p[j]*i(1 - 1/p1)(1 - 1/p2)....(1 - 1/primes[j])`
>
> 化简可得：
>
> ​	`phi[i*primes[j]] = phi[i]*(primes[j] - 1)`
>
> 

```c++
int primes[N], cnt;     // primes[]存储所有素数
int euler[N];           // 存储每个数的欧拉函数
bool st[N];         // st[x]存储x是否被筛掉

void get_eulers(int n)
{
    euler[1] = 1;
    for (int i = 2; i <= n; i ++ )
    {
        if (!st[i])
        {
            primes[cnt ++] = i;
            euler[i] = i - 1;
        }
        for (int j = 0; primes[j] <= n / i; j ++ )
        {
            int t = primes[j] * i;
            st[t] = true;
            if (i % primes[j] == 0)
            {
                euler[t] = euler[i] * primes[j];
                break;
            }
            euler[t] = euler[i] * (primes[j] - 1);
        }
    }
}
```



### 快速幂

快速幂 —— [模板题](https://www.acwing.com/problem/content/877/)

思路：

![快速幂](/legacy/notes/fig-07.png)

先把k转化成二进制的形式，然后就可以知道k应该怎么转换了

```c++
//求 a^k mod p，时间复杂度 O(logk)。

int qmi(int a, int k, int p)
{
    int res = 1;
    while (k)
    {
        if (k&1) res = res * a % p;
        a = a * a % p;
        k >>= 1;
    }
    return res;
}
```

### 扩展欧里几何算法

> 裴蜀定理：
>
> ​		对于任意整数a,b,一定存在非零整数x,y,使得`ax + by = (a,b)`
>
> ​		注意：(a, b)表示最大公约数。

推导：

根据层层递归，对于当前层来说：`ax + by = gcd(a,b) = gcd(b,(a%b)) `然后传到下一层：`gcd(b,(a%b)) = b*x1+(a%b)*y1`,把`a%b=a-(a/b)*b`代入得`a*y1 + b*(x1 – a/b*y1)`,可以看出`x = y1 , y = x1 – a/b*y1`,所以我们在传数的时候，可以把x，y倒过来传，这样，x可以不变，y根据公式计算。

```c++
// 求x, y，使得ax + by = gcd(a, b),gcd
int exgcd(int a, int b, int &x, int &y)
{
    if (!b)
    {
        x = 1; y = 0;
        return a;
    }
    int d = exgcd(b, a % b, y, x);
    y -= (a/b) * x;
    return d;
}
```

### 中国剩余定理

### 高斯消元

高斯消元 —— [模板题](https://www.acwing.com/problem/content/885/)

步骤：

1. 枚举每一列c
2. 找到绝对值最大的一行
3. 将该行换到最上面
4. 将该行第一个数变成1
5. 将下面所有行的第c列消成0

```c++
// a[N][N]是增广矩阵
int gauss()
{
    int c, r;
    for (c = 0, r = 0; c < n; c ++ )
    {
        int t = r;
        for (int i = r; i < n; i ++ )   // 找到绝对值最大的行
            if (fabs(a[i][c]) > fabs(a[t][c]))
                t = i;

        if (fabs(a[t][c]) < eps) continue;

        for (int i = c; i <= n; i ++ ) swap(a[t][i], a[r][i]);      // 将绝对值最大的行换到最顶端
        for (int i = n; i >= c; i -- ) a[r][i] /= a[r][c];      // 将当前行的首位变成1,这里要倒着除，不然会导致后面的数都除以1
        for (int i = r + 1; i < n; i ++ )       // 用当前行将下面所有的列消成0
            if (fabs(a[i][c]) > eps)
                for (int j = n; j >= c; j -- )
                    a[i][j] -= a[r][j] * a[i][c];

        r ++ ;
    }

    if (r < n)
    {
        for (int i = r; i < n; i ++ )
            if (fabs(a[i][n]) > eps)
                return 2; // 无解
        return 1; // 有无穷多组解
    }

    for (int i = n - 1; i >= 0; i -- )
        for (int j = i + 1; j < n; j ++ )
            a[i][n] -= a[i][j] * a[j][n];

    return 0; // 有唯一解
}
```

### 求组合数

递推法求组合数 —— [模板题](https://www.acwing.com/problem/content/887/)

![组合](/legacy/notes/fig-08.png)

```c++
// c[a][b] 表示从a个苹果中选b个的方案数
for (int i = 0; i < N; i ++ )
    for (int j = 0; j <= i; j ++ )
        if (!j) c[i][j] = 1;
        else c[i][j] = (c[i - 1][j] + c[i - 1][j - 1]) % mod;
```

通过预处理逆元的方式求组合数 —— [模板题](https://www.acwing.com/problem/content/888/)

> 什么是逆元？
>
> 每个数a均有唯一的与之对应的乘法逆元x，使得ax≡1(mod m) ， 一个数有逆元的充分必要条件是gcd(a,n)=1，此时逆元唯一存在 。
>
> 逆元一般用扩展欧几里得算法来求得，如果m为素数，那么还可以根据费马小定理得到逆元为a^m - 2modm。

```c++
//本题的计算方法是直接套组合的公式c(n,r) = n!/r!(n - r)!
//首先预处理出所有阶乘取模的余数fact[N]，以及所有阶乘取模的逆元infact[N]
//如果取模的数是质数，可以用费马小定理求逆元
int qmi(int a, int k, int p)    // 快速幂模板
{
    int res = 1;
    while (k)
    {
        if (k & 1) res = (LL)res * a % p;
        a = (LL)a * a % p;
        k >>= 1;
    }
    return res;
}

// 预处理阶乘的余数和阶乘逆元的余数
fact[0] = infact[0] = 1;
for (int i = 1; i < N; i ++ )
{
    fact[i] = (LL)fact[i - 1] * i % mod;
    infact[i] = (LL)infact[i - 1] * qmi(i, mod - 2, mod) % mod;
}

```

**Lucas定理 ——** [模板题](https://www.acwing.com/problem/content/889/)

Lucas定理:

![lucas](/legacy/notes/fig-09.png)

```c++
//若p是质数，则对于任意整数 1 <= m <= n，有：
    C(n, m) = C(n % p, m % p) * C(n / p, m / p) (mod p)

int qmi(int a, int k, int p)  // 快速幂模板
{
    int res = 1 % p;
    while (k)
    {
        if (k & 1) res = (LL)res * a % p;
        a = (LL)a * a % p;
        k >>= 1;
    }
    return res;
}

int C(int a, int b, int p)  // 通过定理求组合数C(a, b)
{
    if (a < b) return 0;

    LL x = 1, y = 1;  // x是分子，y是分母
    for (int i = a, j = 1; j <= b; i --, j ++ )
    {
        x = (LL)x * i % p;
        y = (LL) y * j % p;
    }

    return x * (LL)qmi(y, p - 2, p) % p;
}

int lucas(LL a, LL b, int p)
{
    if (a < p && b < p) return C(a, b, p);
    return (LL)C(a % p, b % p, p) * lucas(a / p, b / p, p) % p;
}
```

**分解质因数法求组合数 ——** [模板题](https://www.acwing.com/problem/content/890/)

```c++
/*
当我们需要求出组合数的真实值，而非对某个数的余数时，分解质因数的方式比较好用：
    1. 筛法求出范围内的所有质数
    2. 通过 C(a, b) = a! / b! / (a - b)! 这个公式求出每个质因子的次数。 n! 中p的次数是 n / p + n / p^2 + n / p^3 + ...
    3. 用高精度乘法将所有质因子相乘

int primes[N], cnt;     // 存储所有质数
int sum[N];     // 存储每个质数的次数
bool st[N];     // 存储每个数是否已被筛掉
*/

void get_primes(int n)      // 线性筛法求素数
{
    for (int i = 2; i <= n; i ++ )
    {
        if (!st[i]) primes[cnt ++ ] = i;
        for (int j = 0; primes[j] <= n / i; j ++ )
        {
            st[primes[j] * i] = true;
            if (i % primes[j] == 0) break;
        }
    }
}


int get(int n, int p)       // 求n！中的次数
{
    int res = 0;
    while (n)
    {
        res += n / p;
        n /= p;
    }
    return res;
}


vector<int> mul(vector<int> a, int b)       // 高精度乘低精度模板
{
    vector<int> c;
    int t = 0;
    for (int i = 0; i < a.size(); i ++ )
    {
        t += a[i] * b;
        c.push_back(t % 10);
        t /= 10;
    }

    while (t)
    {
        c.push_back(t % 10);
        t /= 10;
    }

    return c;
}

get_primes(a);  // 预处理范围内的所有质数

for (int i = 0; i < cnt; i ++ )     // 求每个质因数的次数
{
    int p = primes[i];
    sum[i] = get(a, p) - get(b, p) - get(a - b, p);
}

vector<int> res;
res.push_back(1);

for (int i = 0; i < cnt; i ++ )     // 用高精度乘法将所有质因子相乘
    for (int j = 0; j < sum[i]; j ++ )
        res = mul(res, primes[i]);
```

**卡特兰数 —— [模板题](https://www.acwing.com/problem/content/891/)**

> 给定n个0和n个1，它们按照某种顺序排成长度为2n的序列，满足任意前缀中0的个数都不少于1的个数的序列的数量为： Cat(n) = C(2n, n) / (n + 1)

不理解的话可以看这篇[博客](https://www.cnblogs.com/Morning-Glory/p/11747744.html)

### 容斥原理

具体可以看这篇[博客](https://www.acwing.com/activity/content/code/content/2054457/)

### 博弈论

不理解再研究一下这篇[博客](https://www.acwing.com/solution/content/23435/)

`NIM`游戏 —— [模板题](https://www.acwing.com/problem/content/893/)

> 给定N堆物品，第i堆物品有Ai个。两名玩家轮流行动，每次可以任选一堆，取走任意多个物品，可把一堆取光，但不能不取。取走最后一件物品者获胜。两人都采取最优策略，问先手是否必胜。
>
> 我们把这种游戏称为NIM博弈。把游戏过程中面临的状态称为局面。整局游戏第一个行动的称为先手，第二个行动的称为后手。若在某一局面下无论采取何种行动，都会输掉游戏，则称该局面必败。
> 所谓采取最优策略是指，若在某一局面下存在某种行动，使得行动后对面面临必败局面，则优先采取该行动。同时，这样的局面被称为必胜。我们讨论的博弈问题一般都只考虑理想情况，即两人均无失误，都采取最优策略行动时游戏的结果。
> NIM博弈不存在平局，只有先手必胜和先手必败两种情况。
>
> 定理： NIM博弈先手必胜，当且仅当 A1 ^ A2 ^ … ^ An != 0
>



![nim](/legacy/notes/fig-10.png)

**公平组合游戏ICG**

> 若一个游戏满足：
>
> 1. 由两名玩家交替行动；
> 2. 在游戏进程的任意时刻，可以执行的合法行动与轮到哪名玩家无关；
> 3. 不能行动的玩家判负；
>
> 则称该游戏为一个公平组合游戏。
> NIM博弈属于公平组合游戏，但城建的棋类游戏，比如围棋，就不是公平组合游戏。因为围棋交战双方分别只能落黑子和白子，胜负判定也比较复杂，不满足条件2和条件3。

**有向图游戏**

> 给定一个有向无环图，图中有一个唯一的起点，在起点上放有一枚棋子。两名玩家交替地把这枚棋子沿有向边进行移动，每次可以移动一步，无法移动者判负。该游戏被称为有向图游戏。
> 任何一个公平组合游戏都可以转化为有向图游戏。具体方法是，把每个局面看成图中的一个节点，并且从每个局面向沿着合法行动能够到达的下一个局面连有向边。

**Mex运算**

> 设S表示一个非负整数集合。定义mex(S)为求出不属于集合S的最小非负整数的运算，即：
> mex(S) = min{x}, x属于自然数，且x不属于S

**SG函数**

>在有向图游戏中，对于每个节点x，设从x出发共有k条有向边，分别到达节点y1, y2, …, yk，定义SG(x)为x的后继节点y1, y2, …, yk 的SG函数值构成的集合再执行mex(S)运算的结果，即：
>SG(x) = mex({SG(y1), SG(y2), …, SG(yk)})
>特别地，整个有向图游戏G的SG函数值被定义为有向图游戏起点s的SG函数值，即SG(G) = SG(s)。

有向图游戏的和—— [模板题](https://www.acwing.com/problem/content/895/)

> 设G1, G2, …, Gm 是m个有向图游戏。定义有向图游戏G，它的行动规则是任选某个有向图游戏Gi，并在Gi上行动一步。G被称为有向图游戏G1, G2, …, Gm的和。
> 有向图游戏的和的SG函数值等于它包含的各个子游戏SG函数值的异或和，即：
> SG(G) = SG(G1) ^ SG(G2) ^ … ^ SG(Gm)

**定理**

>有向图游戏的某个局面必胜，当且仅当该局面对应节点的SG函数值大于0。
>有向图游戏的某个局面必败，当且仅当该局面对应节点的SG函数值等于0。





## 动态规划

闫氏DP法:

![dp](/legacy/notes/fig-11.png)

### 背包问题

什么是背包问题？

我们有一个背包和一些物品，背包有一个属性，体积，物品有两个属性，一个是体积，一个是价值，或者说权重。在某一个特定的条件下，如何选择物品放入背包使背包内物品价值(权重)最大。

背包类问题可以看这篇[博客](https://www.cnblogs.com/jbelial/articles/2116074.html)

#### 0-1背包（每件物品只有一个）

例题：[01背包问题](https://www.acwing.com/problem/content/2/)

思路：

`f[i][v]`表示前i件物品恰放入一个容量为v的背包可以获得的最大价值。则其状态转移方程便是：`f[i][v]=max{f[i-1][v],f[i-1][v-c[i]]+w[i]}`。

```c++
#include <iostream>
#include <algorithm>
using namespace std;

const int N = 1010;

int v[N],w[N],f[N];
int n,m;

int main() {
    cin >> n >> m;
    
    for(int i = 1;i <= n;i++) {
        cin >> v[i] >> w[i];
    }
    
    for(int i = 1;i <= n;i++) {
        //这里倒着遍历，是因为我们这里是滚动数组，实际上是用上一层的状态推导下一层的状态，因为j - v[i] <= j,所以，如果正序遍历，f[j - v[i]]会被提前更新掉，当我们在后面计算时，就会出错。
        for(int j = m;j >= v[i];j--) {
            f[j] = max(f[j],f[j - v[i]] + w[i]);
        }
    }
    cout << f[m] << endl;
    return 0;
}
```



#### 完全背包（每件物品有无限个）

例题：[完全背包问题](https://www.acwing.com/problem/content/3/)

公式推导：

![完全背包](/legacy/notes/fig-12.png)

具体可以看[这个](https://www.acwing.com/solution/content/5345/)

代码：

```c++
#include <iostream>
#include <algorithm>
using namespace std;

const int N = 1010;

int v[N],w[N],f[N];
int n,m;

int main() {
    cin >> n >> m;
    
    for(int i = 1;i <= n;i++) {
        cin >> v[i] >> w[i];
    }
    
    for(int i = 1;i <= n;i++) {
        for(int j = v[i];j <= m;j++) {
            f[j] = max(f[j],f[j - v[i]] + w[i]);
        }
    }
    
    cout << f[m] << endl;
    return 0;
}
```



#### 多重背包（每件物品有s~i~个）

多重背包问题和完全背包问题类似，但是可以进行二进制优化，优化成01背包问题。

**暴力版:**

例题：[多重背包问题1](https://www.acwing.com/problem/content/4/)

```c++
#include <iostream>
using namespace std;

const int N = 110;

int v[N],w[N],s[N];
int f[N][N];
int n,m;

int main() {
    cin >> n >> m;
    
    for(int i = 1;i <= n;i++)
        cin >> v[i] >> w[i] >> s[i];
    
    for(int i = 1;i <= n;i++) {
        for(int j = 0;i <= m;j++) {
            for (int k = 0; k <= s[i] && k * v[i] <= j; k ++ )
                f[i][j] = max(f[i][j], f[i - 1][j - v[i] * k] + w[i] * k);
        }
    }
    cout << f[n][m] << endl;
    return 0;
}
```

**优化版：**

>二进制优化：
>
>多重背包问题通常可转化成01背包问题求解。但若将每种物品的数量拆分成多个1的话，时间复杂度会很高，从而导致TLE。所以，需要利用二进制优化思想。即：
>一个正整数n，可以被分解成1,2,4,…,2^(k-1),n-2^k+1的形式。其中，k是满足n-2^k+1>0的最大整数。
>
>如，假设给定价值为2，数量为10的物品，依据二进制优化思想可将10分解为1+2+4+3，则原来价值为2，数量为10的物品可等效转化为价值分别为`1*2，2*2，4*2，3*2，`即价值分别为2，4，8，6，数量均为1的物品。

例题：[多重背包问题](https://www.acwing.com/problem/content/5/)

```c++
#include <iostream>
#include <algorithm>
using namespace std;

const int N = 25000;

int v[N],w[N];
int f[N];
int n,m;

int main() {
    cin >> n >> m;
    int cnt = 0;
    while(n--) {
        int a,b,s;
        cin >> a >> b >> s;
        int k = 1;
        while(k <= s) {
            cnt++;
            v[cnt] = a*k;
            w[cnt] = b*k;
            s -= k;
            k *= 2;
        }
        if(s > 0) {
            cnt++;
            v[cnt] = a*s;
            w[cnt] = b*s;
        }
    }
    
    n = cnt;
    
    for(int i = 1;i <= n;i++) {
        for(int j = m;j >= v[i];j--) {
            f[j] = max(f[j],f[j - v[i]] + w[i]);
        }
    }
    cout << f[m] << endl;
    return 0;
}
```

#### 分组背包（每组物品有若干个，但是每组物品只能选一个）

例题：[分组背包](https://www.acwing.com/problem/content/9/)

```c++
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 110;

int v[N][N],w[N][N],s[N];
int f[N];

int main() {
    
    int n,m;
    cin >> n >> m;
    
    for (int i = 0; i < n; i ++ )
    {
        cin >> s[i];
        for (int j = 0; j < s[i]; j ++ )
            cin >> v[i][j] >> w[i][j];
    }
    
    for(int i = 0;i < n;i++) {
        for(int j = m;j >= 0;j--) {
            for(int k = 0;k < s[i];k++) {
                if(v[i][k] <= j) {
                    f[j] = max(f[j],f[j - v[i][k]] + w[i][k]);
                }
            }
        }
    }
    
    cout << f[m] << endl;
    return 0;
}
```

> 通过观察上面四个题型我们可以发现一个细节，凡是物品只能选一个的，第二层循环就是逆序的。凡是物品能选多个的，第二层循环都是顺序的。
>
> 从状态转移方程上来解释，01背包状态转移方程是`f[i][v]=max{f[i-1][v],f[i-1][v-c[i]]+w[i]}`，下一层的状态需要从上次一层推下来，所以需要逆序(详情见上面)，本质上还是因为每个物品只有一个，所以才逆序。而完全背包问题的状态转移公式是`f[i,j] = Max(f[i-1,j],f[i,j-v]+w)`,我们不需要从上一层推导(注意看下标)，甚至还需要`f[i,j - v]`的值来计算后面的值，所以顺序计算即可。

### 线性DP

闫氏DP：

![线性DP](/legacy/notes/fig-13.png)

[最长上升子序列](https://www.acwing.com/problem/content/description/897/)

[最短编辑距离](https://www.acwing.com/problem/content/904/)



![编辑距离](/legacy/notes/fig-14.png)

```c++
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 1010;

int n, m;
char a[N], b[N];
int f[N][N];

int main()
{
    scanf("%d%s", &n, a + 1);
    scanf("%d%s", &m, b + 1);

    //初始化
    for (int i = 0; i <= m; i ++ ) f[0][i] = i;
    for (int i = 0; i <= n; i ++ ) f[i][0] = i;

    //看看上面的图就懂了
    for (int i = 1; i <= n; i ++ )
        for (int j = 1; j <= m; j ++ )
        {
            f[i][j] = min(f[i - 1][j] + 1, f[i][j - 1] + 1);
            if (a[i] == b[j]) f[i][j] = min(f[i][j], f[i - 1][j - 1]);
            else f[i][j] = min(f[i][j], f[i - 1][j - 1] + 1);
        }

    printf("%d\n", f[n][m]);

    return 0;
}
```

[72.编辑距离](https://leetcode.cn/problems/edit-distance/)

```c++
#include <iostream>
#include <algorithm>
#include <string.h>

using namespace std;

const int N = 1010;

int n,m;
int f[N][N];
char str[N][N];

int edit_distance(char *a,char *b) {
    int n = strlen(a + 1);
    int m = strlen(b + 1);
    
    for(int i = 0;i <= n;i++) f[i][0] = i;
    for(int i = 0;i <= m;i++) f[0][i] = i;
    
    for(int i = 1;i <= n;i++) {
        for(int j = 1;j <= m;j++) {
            f[i][j] = min(f[i - 1][j] + 1,f[i][j - 1] + 1);
            f[i][j] = min(f[i][j],f[i - 1][j - 1] + (a[i] != b[j]));
        }
    }
    return f[n][m];
}

int main() {
    
    cin >> n >> m;
    for(int i = 0;i < n;i++) scanf("%s",str[i] + 1);
    
    while(m--) {
        char s[N];
        int limit;
        scanf("%s%d",s + 1,&limit);
        int res = 0;
        for(int i = 0;i < n;i++) 
            if(edit_distance(str[i],s) <= limit) 
                res++;
        
        printf("%d\n",res);
    }
    
    return 0;
}
```

### 区间DP

**一、什么是区间DP？**

> 顾名思义：区间dp就是在区间上进行动态规划，求解一段区间上的最优解。主要是通过合并小区间的 最优解进而得出整个大区间上最优解的dp算法。

**二、核心思路**

> 既然让我求解在一个区间上的最优解，那么我把这个区间分割成一个个小区间，求解每个小区间的最优解，再合并小区间得到大区间即可。所以在代码实现上，我可以枚举区间长度len为每次分割成的小区间长度（由短到长不断合并），内层枚举该长度下可以的起点，自然终点也就明了了。然后在这个起点终点之间枚举分割点，求解这段小区间在某个分割点下的最优解。

**三、解题模板**

```c++
for(int len = 1;len<=n;len++){//枚举长度
	for(int j = 1;j+len<=n+1;j++){//枚举起点，ends<=n
        int ends = j+len - 1;
        for(int i = j;i<ends;i++){//枚举分割点，更新小区间最优解
            dp[j][ends] = min(dp[j][ends],dp[j][i]+dp[i+1][ends]+something);
        }
    }
}
```

例题：

[石子合并](https://www.acwing.com/problem/content/284/)

![合并石子](/legacy/notes/fig-15.png)

[戳气球](https://leetcode.cn/problems/burst-balloons/)

更多内容看这篇[博客](https://blog.csdn.net/qq_40772692/article/details/80183248)

### 计数类DP

[整数划分](https://www.acwing.com/problem/content/902/)

思路：

这题可以看成完全背包问题，背包容量为n，物品的体积是1~n,所以状态转移方程为：`f[i][j] = f[i - 1][j] + f[i - 1][j - i] + ... + f[i - 1][j - i*s] `,我们发现`f[i][j - i] =  + f[i - 1][j - i] + ... + f[i - 1][j - i*s]`,所以化简得：`f[i][j] = f[i - 1][j] + f[i][j - i]`,一维化的：`f[j] = f[j] + f[j - i]`

```c++
#include <iostream>

using namespace std;

const int N = 1010,mod = 1e9 + 7;

int f[N];

int main() {
    int n;
    cin >> n;
    
    f[0] = 1;
    for(int i = 1;i <= n;i++) {
        for(int j = i;j <= n;j++) {
            f[j] = (f[j] + f[j - i])%mod;
        }
    }
    cout << f[n] << endl;
    return 0;
}
```

第二种思路:

![整数划分](/legacy/notes/fig-16.png)

我们把集合分为两种，一个是最小值为1的方案，一个是最小值大于1的方案，左边的集合的每个方案减一，则每个方案和都减一并且数量减一，右边的集合每个方案减一，但是里面的数都大于一，数量不变，所以状态转移方程为`f[i][j] = f[i - 1][j - 1] + f[i - j][j]`,最后结果累加即可。

```c++
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 1010, mod = 1e9 + 7;

int n;
int f[N][N];

int main()
{
    cin >> n;

    f[1][1] = 1;
    for (int i = 2; i <= n; i ++ )
        for (int j = 1; j <= i; j ++ )
            f[i][j] = (f[i - 1][j - 1] + f[i - j][j]) % mod;

    int res = 0;
    for (int i = 1; i <= n; i ++ ) res = (res + f[n][i]) % mod;

    cout << res << endl;

    return 0;
}
```

### 数位统计DP

可以看这篇[博客](https://oi-wiki.org/dp/number/)

例题：

[数字1的个数](https://leetcode.cn/problems/number-of-digit-one/submissions/)

[面试题 17.06. 2出现的次数](https://leetcode.cn/problems/number-of-2s-in-range-lcci/)

[计数问题](https://www.acwing.com/problem/content/340/)

![数位dp](/legacy/notes/fig-17.png)

```c++
#include <iostream>
#include <algorithm>
#include <vector>

using namespace std;

const int N = 10;

/*

001~abc-1, 999

abc
    1. num[i] < x, 0
    2. num[i] == x, 0~efg
    3. num[i] > x, 0~999

*/

//求l~r区间的数值。
int get(vector<int> num, int l, int r)
{
    int res = 0;
    for (int i = l; i >= r; i -- ) res = res * 10 + num[i];
    return res;
}
//求十的x次方
int power10(int x)
{
    int res = 1;
    while (x -- ) res *= 10;
    return res;
}
//求1~nx的数量
int count(int n, int x)
{
    if (!n) return 0;

    vector<int> num;
    while (n)
    {
        num.push_back(n % 10);
        n /= 10;
    }
    n = num.size();

    int res = 0;
    for (int i = n - 1 - !x; i >= 0; i -- )
    {
        if (i < n - 1)
        {
            res += get(num, n - 1, i + 1) * power10(i);
            if (!x) res -= power10(i);
        }

        if (num[i] == x) res += get(num, i - 1, 0) + 1;
        else if (num[i] > x) res += power10(i);
    }

    return res;
}

int main()
{
    int a, b;
    while (cin >> a >> b , a)
    {
        if (a > b) swap(a, b);

        for (int i = 0; i <= 9; i ++ )
            cout << count(b, i) - count(a - 1, i) << ' ';
        cout << endl;
    }

    return 0;
}
```

### 状态压缩DP

[蒙德里安的梦想](https://www.acwing.com/problem/content/293/)

![蒙特利安的猜想](/legacy/notes/fig-18.png)

思路：

我们的方案是先把横着放的放好，然后竖着的就自动放好了，满足条件的情况需要满足两种条件，一个是在同一行间隔的两列不能同时为1，因为这样中间就会有空出来的一个空格，所以`j&K == 0`，另一个是竖着的空位长度必须是偶数，这样就可以竖着放置方块。

```c++
#include <cstring>
#include <iostream>
#include <algorithm>
#include <vector>

using namespace std;

typedef long long LL;

const int N = 12, M = 1 << N;

int n, m;
LL f[N][M];
vector<int> state[M];
bool st[M];

int main()
{
    while (cin >> n >> m, n || m)
    {
        //初始化这个数，判断这个数是否存在连续的奇数0
        for (int i = 0; i < 1 << n; i ++ )
        {
            int cnt = 0;
            bool is_valid = true;
            for (int j = 0; j < n; j ++ )
                if (i >> j & 1)
                {
                    if (cnt & 1)
                    {
                        is_valid = false;
                        break;
                    }
                    cnt = 0;
                }
                else cnt ++ ;
            if (cnt & 1) is_valid = false;
            st[i] = is_valid;
        }
        //预处理所有两两匹配的状态
        for (int i = 0; i < 1 << n; i ++ )
        {
            state[i].clear();
            for (int j = 0; j < 1 << n; j ++ )
                if ((i & j) == 0 && st[i | j])
                    state[i].push_back(j);
        }

        memset(f, 0, sizeof f);
        f[0][0] = 1;
        for (int i = 1; i <= m; i ++ )
            for (int j = 0; j < 1 << n; j ++ )
                for (auto k : state[j])//枚举当第i列的状态为j的时候k的状态数量
                    f[i][j] += f[i - 1][k];//第i列和第i - 2行定住时，第i - 1列就定死了。

        cout << f[m][0] << endl;
    }

    return 0;
}
```

[最短Hamilton路径](https://www.acwing.com/problem/content/93/)

```c++
#include <iostream>
#include <cstring>
#include <algorithm>

using namespace std;

const int N = 20,M = 1 << 20;

int n;
int f[M][N],w[N][N];//

/*
思路:

我们用1表示经过这个点，0表示为未经过这个点，所以最多二十位就可以表示所有状态
这里用i表示状态。例如：1001表示经过了0号点和三号点，对应的i就是9。

f[i][j]表示在i的状态下，当前点为j的长度。

f[i - (1 << j)][k] + w[k][j]表示把j这个点去掉后，当前点为k，从k到j这个点的长度。

*/


int main() {
    cin >> n;
    for(int i = 0;i < n;i++) {
        for(int j = 0;j < n;j++) {
            cin >> w[i][j];
        }
    }
    memset(f, 0x3f, sizeof f);
    f[1][0] = 0;
    //遍历每一种情况
    for(int i = 0;i < 1 << n;i++) {
        //遍历每一个点
        for(int j = 0;j < n;j++) {
            //当第j位存在时，去掉j，遍历其他点的状态。
            if(i >> j & 1) {
                for(int k = 0;k < n;k++) {
                    //如果k号点存在，则更新一下f[i][j];
                    if(i - (1 << j) >> k & 1) {
                        f[i][j] = min(f[i][j],f[i - (1 << j)][k] + w[k][j]);
                    }
                }
            }
        }
    }
    //输出全是1的状态下，当前点为n - 1号点的长度
    cout << f[(1 << n) - 1][n - 1] << endl;
    return 0;
    
}
```

### 树形DP

[没有上司的舞会](https://www.acwing.com/problem/content/287/)

```c++
/*

根据职员之间的关系可以画出一棵树，对于任意一个点来说都有两种选择，选择这个点和不选这个点
选择这个点为f[u][1],不选这个点为f[u][0]
当选择这个点时候，f[u][1] += f[j][0] 直接加上不选子节点的结果
当不选择这个点时候 f[u][0] += max(f[j][0],f[j][1]) 加上选择某个子节点节点中的的最大值

*/

#include <iostream>
#include <cstring>
#include <algorithm>

using namespace std;

const int N  = 6010;

int n;
int f[N][2],happy[N];
int e[N],ne[N],h[N],idx;
bool has_father[N];

void add(int a,int b) {
    e[idx] = b;
    ne[idx] = h[a];
    h[a] = idx++;
}

void dfs(int u) {
    f[u][1] = happy[u];
    
    for(int i = h[u];~i;i = ne[i]) {
        int j = e[i];
        dfs(j);
        f[u][0] += max(f[j][0],f[j][1]);
        f[u][1] += f[j][0];
    }
}

int main() {
    cin >> n;
    for(int i = 1;i <= n;i++) cin >> happy[i];
    memset(h,-1,sizeof h);
    for(int i = 0;i < n - 1;i++) {
        int a,b;
        cin >> a >> b;
        add(b,a);
        has_father[a] = true;
    }
    
    int root = 1;
    while(has_father[root])root++;
    
    dfs(root);
    
    cout << max(f[root][0],f[root][1]) << endl;
    return 0;
}
```

### 记忆化搜索

[滑雪](https://www.acwing.com/problem/content/903/)

```c++
/*
f[i][j] 表示经过i,j点的最大滑雪长度。
所以可以对f[i][j]记忆化
*/

#include <cstring>
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 310;

int n, m;
int g[N][N];
int f[N][N];

int dx[4] = {-1, 0, 1, 0}, dy[4] = {0, 1, 0, -1};

int dp(int x, int y)
{
    int &v = f[x][y];
    if (v != -1) return v;

    v = 1;
    for (int i = 0; i < 4; i ++ )
    {
        int a = x + dx[i], b = y + dy[i];
        if (a >= 1 && a <= n && b >= 1 && b <= m && g[x][y] > g[a][b])
            v = max(v, dp(a, b) + 1);
    }

    return v;
}

int main()
{
    scanf("%d%d", &n, &m);
    for (int i = 1; i <= n; i ++ )
        for (int j = 1; j <= m; j ++ )
            scanf("%d", &g[i][j]);

    memset(f, -1, sizeof f);

    int res = 0;
    for (int i = 1; i <= n; i ++ )
        for (int j = 1; j <= m; j ++ )
            res = max(res, dp(i, j));

    printf("%d\n", res);

    return 0;
}
```



## 贪心

### 区间问题

[区间选点](https://www.acwing.com/problem/content/907/)

思路：

1. 将每个区间按照右端点从小到大排序
2. 从前往后依次枚举每个区间，如果当前区间中已经包含点，则直接pass，否则，选择当前区间的右端点。

```c++
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 100010;

int n;
struct Range
{
    int l, r;
    bool operator< (const Range &W)const
    {
        return r < W.r;
    }
}range[N];

int main()
{
    scanf("%d", &n);
    for (int i = 0; i < n; i ++ ) scanf("%d%d", &range[i].l, &range[i].r);

    sort(range, range + n);

    int res = 0, ed = -2e9;
    for (int i = 0; i < n; i ++ )
        if (range[i].l > ed)
        {
            res ++ ;
            ed = range[i].r;
        }

    printf("%d\n", res);

    return 0;
}
```

[最大不相交区间数量](https://www.acwing.com/problem/content/910/)

```c++
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 100010;

int n;
struct Range
{
    int l, r;
    bool operator< (const Range &W)const
    {
        return r < W.r;
    }
}range[N];

int main()
{
    scanf("%d", &n);
    for (int i = 0; i < n; i ++ ) scanf("%d%d", &range[i].l, &range[i].r);

    sort(range, range + n);

    int res = 0, ed = -2e9;
    for (int i = 0; i < n; i ++ )
        if (ed < range[i].l)
        {
            res ++ ;
            ed = range[i].r;
        }

    printf("%d\n", res);

    return 0;
}

```



[区间分组](https://www.acwing.com/video/39/)



```c++
#include <iostream>
#include <algorithm>
#include <queue>

using namespace std;

const int N = 100010;

int n;
struct Range
{
    int l, r;
    bool operator< (const Range &W)const
    {
        return l < W.l;
    }
}range[N];

int main()
{
    scanf("%d", &n);
    for (int i = 0; i < n; i ++ )
    {
        int l, r;
        scanf("%d%d", &l, &r);
        range[i] = {l, r};
    }

    sort(range, range + n);

    priority_queue<int, vector<int>, greater<int>> heap;
    for (int i = 0; i < n; i ++ )
    {
        auto r = range[i];
        if (heap.empty() || heap.top() >= r.l) heap.push(r.r);
        else
        {
            heap.pop();
            heap.push(r.r);
        }
    }

    printf("%d\n", heap.size());

    return 0;
}

```

[区间覆盖](https://www.acwing.com/problem/content/909/)

思路：

1. 将所有区间按照左端点从小到大排序
2. 从前往后依次枚举每个区间，在所有覆盖start的区间中，选择右端点最大的区间，然后将start更新成右端点的最大值。

```c++
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 100010;

int n;
struct Range
{
    int l, r;
    bool operator< (const Range &W)const
    {
        return l < W.l;
    }
}range[N];

int main()
{
    int st, ed;
    scanf("%d%d", &st, &ed);
    scanf("%d", &n);
    for (int i = 0; i < n; i ++ )
    {
        int l, r;
        scanf("%d%d", &l, &r);
        range[i] = {l, r};
    }

    sort(range, range + n);

    int res = 0;
    bool success = false;
    for (int i = 0; i < n; i ++ )
    {
        int j = i, r = -2e9;
        while (j < n && range[j].l <= st)
        {
            r = max(r, range[j].r);
            j ++ ;
        }

        if (r < st)
        {
            res = -1;
            break;
        }

        res ++ ;
        if (r >= ed)
        {
            success = true;
            break;
        }

        st = r;
        i = j - 1;
    }

    if (!success) res = -1;
    printf("%d\n", res);

    return 0;
}
```



### Huffman树

### 排序不等式

[排队打水](https://www.acwing.com/problem/content/description/915/)

思路：

从小到大排序，然后计算。

```c++
#include <iostream>
#include <algorithm>

using namespace std;

typedef long long LL;
const int N = 100010;

int a[N];
int n;

int main() {
    LL res = 0;;
    cin >> n;
    for(int i = 0;i < n;i++) {
        scanf("%d",&a[i]);
    }
    sort(a,a + n);
    for(int i = 0;i < n;i++) {
        res += a[i]*(n - i - 1);
    }
    cout << res << endl;
    
    return 0;
}
```

### 绝对值不等式

思路：

![货仓选址](/legacy/notes/fig-19.png)

可以证明若想距离最小，在最中间就可以了。

[货仓选址](https://www.acwing.com/problem/content/106/)

```c++
#include <iostream>
#include <algorithm>

using namespace std;

const int N = 100010;

int n;
int q[N];

int main()
{
    scanf("%d", &n);

    for (int i = 0; i < n; i ++ ) scanf("%d", &q[i]);

    sort(q, q + n);

    int res = 0;
    for (int i = 0; i < n; i ++ ) res += abs(q[i] - q[n / 2]);

    printf("%d\n", res);

    return 0;
}
```

### 推公式

[耍杂技的牛](https://www.acwing.com/problem/content/description/127/)

思路：

![耍杂技的牛](/legacy/notes/fig-20.png)

![耍杂技的牛1](/legacy/notes/fig-21.png)

```c++
#include <iostream>
#include <algorithm>

using namespace std;

typedef pair<int, int> PII;

const int N = 50010;

int n;
PII cow[N];

int main()
{
    scanf("%d", &n);
    for (int i = 0; i < n; i ++ )
    {
        int s, w;
        scanf("%d%d", &w, &s);
        cow[i] = {w + s, w};
    }

    sort(cow, cow + n);

    int res = -2e9, sum = 0;
    for (int i = 0; i < n; i ++ )
    {
        int s = cow[i].first - cow[i].second, w = cow[i].second;
        res = max(res, sum - s);
        sum += w;
    }

    printf("%d\n", res);

    return 0;
}
```

## 时空复杂度分析

![复杂度](/legacy/notes/fig-22.png)





### 代码时间复杂度分析

1. 纯循环：直接数
2. 递归：比如快排，归并：一共递归`logn`层，每层是n，所以一共是`nlogn`。













