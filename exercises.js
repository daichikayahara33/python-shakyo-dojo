// Python 写経道場 - 問題データ
const exercises = [
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATEGORY: 基礎アルゴリズム
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'fizzbuzz',
    title: 'FizzBuzz',
    category: '基礎',
    difficulty: 'easy',
    source: 'TheAlgorithms/Python',
    code: `def fizzbuzz(n: int) -> str:
    """
    >>> fizzbuzz(3)
    'Fizz'
    >>> fizzbuzz(5)
    'Buzz'
    >>> fizzbuzz(15)
    'FizzBuzz'
    >>> fizzbuzz(1)
    '1'
    """
    if n % 15 == 0:
        return "FizzBuzz"
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    return str(n)


def main():
    for i in range(1, 101):
        print(fizzbuzz(i))


if __name__ == "__main__":
    main()`,
    questions: [
      {
        q: 'なぜ n % 15 を最初にチェックしているのか？順序を変えるとどうなる？',
        answer: '15は3と5の最小公倍数。n % 3 を先にチェックすると、15の倍数のとき "Fizz" が返ってしまい "FizzBuzz" に到達しない。条件分岐は「より特殊な条件」を先に書く必要がある。'
      },
      {
        q: 'if __name__ == "__main__": は何のためにある？',
        answer: 'このファイルが直接実行された時だけ main() を呼ぶ。他のファイルから import された時は実行しない。モジュールとして再利用可能にするPythonの慣習。'
      },
      {
        q: '型ヒント (n: int) -> str は実行時に何をするか？',
        answer: '実行時には何もしない（Pythonは動的型付け言語）。開発者への情報提供と、mypy等の型チェッカーによる静的解析のために使う。IDEの補完も改善される。'
      },
      {
        q: 'docstring内の >>> は何の機能か？',
        answer: 'doctest。python -m doctest fizzbuzz.py で実行すると、>>> の行をPythonコードとして実行し、次の行と出力を比較してテストできる。ドキュメントとテストを兼ねる。'
      }
    ]
  },
  {
    id: 'binary_search',
    title: 'Binary Search',
    category: '基礎',
    difficulty: 'easy',
    source: 'TheAlgorithms/Python',
    code: `def binary_search(sorted_collection: list[int], item: int) -> int | None:
    """
    >>> binary_search([0, 5, 7, 10, 15], 0)
    0
    >>> binary_search([0, 5, 7, 10, 15], 15)
    4
    >>> binary_search([0, 5, 7, 10, 15], 6)
    """
    left = 0
    right = len(sorted_collection) - 1

    while left <= right:
        midpoint = left + (right - left) // 2
        current_item = sorted_collection[midpoint]

        if current_item == item:
            return midpoint
        elif item < current_item:
            right = midpoint - 1
        else:
            left = midpoint + 1

    return None


if __name__ == "__main__":
    import doctest
    doctest.testmod()`,
    questions: [
      {
        q: 'なぜ (left + right) // 2 ではなく left + (right - left) // 2 と書くのか？',
        answer: '数学的には同じ結果だが、(left + right) は非常に大きな数でオーバーフローする可能性がある（C/Javaなど）。Pythonでは整数にサイズ制限がないため問題ないが、プロの習慣として安全な書き方が使われる。'
      },
      {
        q: 'while の条件がなぜ left <= right であって left < right ではないのか？',
        answer: 'left == right の時、まだ1つの要素が未チェック。< にするとその要素を見逃す。例: [5] で 5 を探す場合、left=0, right=0 で、<= なら midpoint=0 で見つかるが、< だとループに入らない。'
      },
      {
        q: '見つからない場合に -1 ではなく None を返しているのはなぜか？',
        answer: 'Pythonでは「値が存在しない」を表すのに None を使うのが慣習的。-1 は有効なインデックス（末尾）と紛らわしい。None なら型チェッカーで int | None として扱え、呼び出し側に None チェックを強制できる。'
      },
      {
        q: 'このアルゴリズムの計算量は？なぜその計算量になるか説明せよ',
        answer: 'O(log n)。毎回探索範囲が半分になるため。n個の要素が 1個になるまで何回半分にできるか → log₂(n) 回。100万件でも約20回の比較で見つかる。'
      }
    ]
  },
  {
    id: 'quicksort',
    title: 'Quick Sort',
    category: '基礎',
    difficulty: 'medium',
    source: 'TheAlgorithms/Python',
    code: `def quick_sort(collection: list) -> list:
    """
    >>> quick_sort([0, 5, 3, 2, 2])
    [0, 2, 2, 3, 5]
    >>> quick_sort([])
    []
    >>> quick_sort([-2, 5, 0, -45])
    [-45, -2, 0, 5]
    """
    if len(collection) < 2:
        return collection

    pivot_index = len(collection) // 2
    pivot = collection[pivot_index]

    lesser = [item for item in collection if item < pivot]
    equal = [item for item in collection if item == pivot]
    greater = [item for item in collection if item > pivot]

    return [*quick_sort(lesser), *equal, *quick_sort(greater)]


if __name__ == "__main__":
    user_input = input("Enter numbers separated by a comma: ").strip()
    unsorted = [int(item) for item in user_input.split(",")]
    print(quick_sort(unsorted))`,
    questions: [
      {
        q: 'リスト内包表記 [item for item in collection if item < pivot] を for ループで書き直すとどうなるか？',
        answer: 'lesser = []\\nfor item in collection:\\n    if item < pivot:\\n        lesser.append(item)\\n\\nリスト内包表記は同じ処理を1行で書ける。可読性が高く、Pythonでは内包表記の方がわずかに高速（内部でCレベルで最適化される）。'
      },
      {
        q: '[*quick_sort(lesser), *equal, *quick_sort(greater)] の * は何をしているか？',
        answer: 'アンパック演算子。リストを展開して要素を取り出す。[*[1,2], *[3], *[4,5]] → [1,2,3,4,5]。+ 演算子で quick_sort(lesser) + equal + quick_sort(greater) と書いても同じ。'
      },
      {
        q: '再帰の終了条件はなぜ len(collection) < 2 なのか？',
        answer: '要素が0個（空リスト）または1個のリストは既にソート済み。これがベースケース。この条件がないと無限再帰でスタックオーバーフローする。'
      },
      {
        q: 'pivot を先頭ではなく中央から選ぶのはなぜか？',
        answer: '先頭を選ぶと、既にソート済みのリストで最悪ケース O(n²) になる（毎回1個と残り全部に分割される）。中央を選ぶとソート済みリストでも均等に分割されやすく、平均的に O(n log n) を維持しやすい。'
      }
    ]
  },
  {
    id: 'merge_sort',
    title: 'Merge Sort',
    category: '基礎',
    difficulty: 'medium',
    source: 'TheAlgorithms/Python',
    code: `def merge_sort(collection: list) -> list:
    """
    >>> merge_sort([0, 5, 3, 2, 2])
    [0, 2, 2, 3, 5]
    >>> merge_sort([])
    []
    >>> merge_sort([-2, 5, 0, -45])
    [-45, -2, 0, 5]
    """
    if len(collection) < 2:
        return collection

    mid = len(collection) // 2
    left = merge_sort(collection[:mid])
    right = merge_sort(collection[mid:])

    return merge(left, right)


def merge(left: list, right: list) -> list:
    result = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1

    result.extend(left[i:])
    result.extend(right[j:])
    return result


if __name__ == "__main__":
    import doctest
    doctest.testmod()`,
    questions: [
      {
        q: 'Quick Sort と Merge Sort の違いは何か？それぞれどういう場面で使うか？',
        answer: 'Quick Sortは「分割」に手間をかけ「結合」は不要。Merge Sortは「分割」は単純で「結合（merge）」に手間をかける。Merge Sortは最悪でも O(n log n) が保証される（Quick Sortは O(n²) になりうる）。安定ソート（同値の順序が保持される）なのもMerge Sortの利点。Pythonの組み込み sorted() はTimSort（Merge Sortの改良版）を使っている。'
      },
      {
        q: 'merge 関数の while ループが終わった後、なぜ extend が2回必要か？',
        answer: 'whileループは left か right のどちらかを使い切ったら終了する。残った方にはまだ要素がある。例: left=[1,3,5], right=[2,4] の場合、[2,4]を使い切った時点で left に [5] が残る。extend で残りを追加する。'
      },
      {
        q: 'left[i] <= right[j] の <= を < に変えるとどうなるか？',
        answer: '動作は正しいが「安定ソート」ではなくなる。<= にすることで、同じ値の要素の元の順序が保持される（安定性）。例: [(3,"a"), (3,"b")] をソートした時、<= なら元の順序を維持、< だと入れ替わる可能性がある。'
      }
    ]
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci（3つの実装）',
    category: '基礎',
    difficulty: 'easy',
    source: 'TheAlgorithms/Python',
    code: `from functools import lru_cache


def fibonacci_recursive(n: int) -> int:
    """
    Naive recursive fibonacci. O(2^n) time.
    >>> fibonacci_recursive(10)
    55
    """
    if n < 2:
        return n
    return fibonacci_recursive(n - 1) + fibonacci_recursive(n - 2)


@lru_cache(maxsize=None)
def fibonacci_cached(n: int) -> int:
    """
    Memoized fibonacci using lru_cache. O(n) time.
    >>> fibonacci_cached(10)
    55
    """
    if n < 2:
        return n
    return fibonacci_cached(n - 1) + fibonacci_cached(n - 2)


def fibonacci_iterative(n: int) -> int:
    """
    Iterative fibonacci. O(n) time, O(1) space.
    >>> fibonacci_iterative(10)
    55
    """
    if n < 2:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b


if __name__ == "__main__":
    for i in range(11):
        assert fibonacci_recursive(i) == fibonacci_cached(i) == fibonacci_iterative(i)
    print("All implementations produce the same results.")`,
    questions: [
      {
        q: 'なぜ素朴な再帰版は遅いのか？具体的に fibonacci_recursive(5) で何が起きるか説明せよ',
        answer: 'fib(5)→fib(4)+fib(3)→それぞれがまたfib(3)+fib(2)とfib(2)+fib(1)を呼ぶ…と指数的に計算が爆発する。fib(3)が2回、fib(2)が3回計算される。同じ計算を何度も繰り返すため O(2^n)。'
      },
      {
        q: '@lru_cache(maxsize=None) は何をしているか？',
        answer: 'Least Recently Used Cache。関数の引数と結果を辞書に記録し、同じ引数で再呼び出しされたら計算せずキャッシュから返す。maxsize=None は無制限にキャッシュ。これにより O(2^n) が O(n) になる。'
      },
      {
        q: 'a, b = b, a + b という書き方は何か？普通の代入文と何が違うか？',
        answer: 'タプルアンパッキングによる同時代入。右辺が先に全て評価されてから左辺に代入される。a=b; b=a+b と書くと、bに代入する時点でaが既に変わっているため結果が違う。一時変数不要で値を交換・更新できる。'
      },
      {
        q: 'for _ in range(2, n + 1) のアンダースコア _ は何を意味するか？',
        answer: '慣習的に「この変数は使わない」ことを示す。ループカウンタの値自体は不要で、n-1回繰り返すことだけが目的。Pythonの文法ではなく、開発者間の慣習。'
      }
    ]
  },
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATEGORY: データ構造
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'stack',
    title: 'Stack (LIFO)',
    category: 'データ構造',
    difficulty: 'easy',
    source: 'TheAlgorithms/Python',
    code: `from typing import Generic, TypeVar

T = TypeVar("T")


class Stack(Generic[T]):
    """
    >>> stack = Stack()
    >>> stack.push(1)
    >>> stack.push(2)
    >>> stack.peek()
    2
    >>> stack.pop()
    2
    >>> bool(stack)
    True
    >>> stack.pop()
    1
    >>> bool(stack)
    False
    """

    def __init__(self) -> None:
        self._data: list[T] = []

    def __len__(self) -> int:
        return len(self._data)

    def __bool__(self) -> bool:
        return bool(self._data)

    def __repr__(self) -> str:
        return f"Stack({self._data})"

    def push(self, item: T) -> None:
        self._data.append(item)

    def pop(self) -> T:
        if not self:
            raise IndexError("pop from empty stack")
        return self._data.pop()

    def peek(self) -> T:
        if not self:
            raise IndexError("peek from empty stack")
        return self._data[-1]


if __name__ == "__main__":
    import doctest
    doctest.testmod()`,
    questions: [
      {
        q: '__len__、__bool__、__repr__ はそれぞれどういう時に呼ばれるか？',
        answer: '__len__: len(stack) を呼んだ時。__bool__: if stack: や bool(stack) の時。__repr__: print(stack) や対話モードで変数を表示する時。これらをダンダーメソッド（特殊メソッド）と呼び、Pythonの組み込み関数やオペレータと連携させる仕組み。'
      },
      {
        q: 'if not self: は何をチェックしている？内部でどう評価されるか？',
        answer: 'self.__bool__() を呼び出す。__bool__ は bool(self._data) を返す。空リストは False、要素があれば True。つまり「スタックが空かどうか」をチェックしている。Pythonでは not [] → True。'
      },
      {
        q: 'self._data のアンダースコア1つは何を意味するか？2つ（__data）との違いは？',
        answer: '1つ: 慣習的な「プライベート」。外部からアクセスしないでほしいというサイン（強制力なし）。2つ: Name Mangling（名前修飾）。_Stack__data に変換され、外部から直接アクセスしにくくなる（ただし完全な制限ではない）。通常は1つで十分。'
      },
      {
        q: 'Generic[T] と TypeVar は何のために使うか？使わない場合との違いは？',
        answer: 'ジェネリクス。Stack[int] のように型パラメータを指定できる。型チェッカーが stack.push("abc") を Stack[int] に対してエラーにできる。使わなくても動作するが、大規模プロジェクトでバグを早期発見するために使う。'
      }
    ]
  },
  {
    id: 'queue',
    title: 'Queue (FIFO)',
    category: 'データ構造',
    difficulty: 'easy',
    source: 'TheAlgorithms/Python',
    code: `from collections import deque
from typing import Generic, TypeVar

T = TypeVar("T")


class Queue(Generic[T]):
    """
    A FIFO (first in, first out) queue.

    >>> q = Queue()
    >>> q.enqueue("first")
    >>> q.enqueue("second")
    >>> q.enqueue("third")
    >>> q.dequeue()
    'first'
    >>> q.peek()
    'second'
    >>> len(q)
    2
    """

    def __init__(self) -> None:
        self._data: deque[T] = deque()

    def __len__(self) -> int:
        return len(self._data)

    def __bool__(self) -> bool:
        return bool(self._data)

    def __repr__(self) -> str:
        return f"Queue({list(self._data)})"

    def enqueue(self, item: T) -> None:
        self._data.append(item)

    def dequeue(self) -> T:
        if not self:
            raise IndexError("dequeue from empty queue")
        return self._data.popleft()

    def peek(self) -> T:
        if not self:
            raise IndexError("peek from empty queue")
        return self._data[0]


if __name__ == "__main__":
    import doctest
    doctest.testmod()`,
    questions: [
      {
        q: 'なぜ内部で list ではなく deque を使っているのか？',
        answer: 'list.pop(0) は O(n)（先頭を削除すると全要素をずらす必要がある）。deque.popleft() は O(1)。キューは先頭からの削除が頻繁なので、deque が適している。deque は双方向連結リストで両端の操作が O(1)。'
      },
      {
        q: 'Stack と Queue の構造は非常に似ている。どこが違うか？',
        answer: 'Stack: push(append) + pop(末尾から取り出し) → LIFO。Queue: enqueue(append) + dequeue(先頭から取り出し) → FIFO。内部データ構造も Stack は list、Queue は deque を使うのが効率的。取り出す側が逆。'
      },
      {
        q: 'Queue はどういう場面で使われるか？具体例を3つ挙げよ',
        answer: '1. タスクキュー（ジョブの順番待ち、印刷キュー）。2. BFS（幅優先探索）のノード管理。3. メッセージキュー（マイクロサービス間の通信、RabbitMQ/SQS）。「先着順」で処理する場面全般。'
      }
    ]
  },
  {
    id: 'linked_list',
    title: 'Singly Linked List',
    category: 'データ構造',
    difficulty: 'medium',
    source: 'TheAlgorithms/Python',
    code: `from __future__ import annotations

from dataclasses import dataclass
from typing import Any, Iterator


@dataclass
class Node:
    data: Any
    next_node: Node | None = None


class LinkedList:
    def __init__(self) -> None:
        self.head: Node | None = None

    def __iter__(self) -> Iterator[Any]:
        node = self.head
        while node:
            yield node.data
            node = node.next_node

    def __len__(self) -> int:
        return sum(1 for _ in self)

    def __repr__(self) -> str:
        return " -> ".join(str(item) for item in self)

    def push(self, new_data: Any) -> None:
        new_node = Node(new_data, self.head)
        self.head = new_node

    def append(self, new_data: Any) -> None:
        new_node = Node(new_data)
        if not self.head:
            self.head = new_node
            return
        current = self.head
        while current.next_node:
            current = current.next_node
        current.next_node = new_node

    def delete(self, data: Any) -> None:
        if not self.head:
            return
        if self.head.data == data:
            self.head = self.head.next_node
            return
        current = self.head
        while current.next_node:
            if current.next_node.data == data:
                current.next_node = current.next_node.next_node
                return
            current = current.next_node

    def reverse(self) -> None:
        prev = None
        current = self.head
        while current:
            next_node = current.next_node
            current.next_node = prev
            prev = current
            current = next_node
        self.head = prev


if __name__ == "__main__":
    ll = LinkedList()
    for i in range(5):
        ll.push(i)
    print(ll)
    ll.reverse()
    print(ll)`,
    questions: [
      {
        q: 'push（先頭に追加）と append（末尾に追加）の計算量の違いとその理由は？',
        answer: 'push: O(1)。新ノードのnext_nodeをheadに向けて、headを新ノードに更新するだけ。append: O(n)。末尾を見つけるために先頭から順に辿る必要がある（末尾へのポインタを保持していないため）。'
      },
      {
        q: '__iter__ の yield は何をしているか？yield がない場合どう書く必要があるか？',
        answer: 'yield はジェネレータを作る。呼ばれるたびに1つの値を返して関数を一時停止し、次に呼ばれた時に続きから実行する。yield なしでは、全データをリストに集めてからイテレータを返す必要がある（メモリ効率が悪い）。'
      },
      {
        q: 'reverse メソッドの3つのポインタ (prev, current, next_node) それぞれの役割を説明せよ',
        answer: 'prev: 反転済みの最後のノード（新しいリストの先頭方向）。current: 今処理しているノード。next_node: currentの元の次ノード（退避用、current.next_nodeを書き換える前に保存しておかないと辿れなくなる）。各ステップで矢印の向きを逆にしていく。'
      },
      {
        q: 'from __future__ import annotations は何のために必要か？',
        answer: 'Node クラスの定義中に Node | None と自分自身の型を参照するため。通常、クラス定義が完了する前にその型名は使えない。この import により、全ての型ヒントが文字列として遅延評価され、前方参照が可能になる。Python 3.10+ では不要になる予定だったが延期された。'
      }
    ]
  },
  {
    id: 'hash_table',
    title: 'Hash Table',
    category: 'データ構造',
    difficulty: 'medium',
    source: 'TheAlgorithms/Python',
    code: `class HashTable:
    """
    A simple hash table with chaining for collision resolution.

    >>> ht = HashTable()
    >>> ht["name"] = "Python"
    >>> ht["name"]
    'Python'
    >>> ht["version"] = 3.12
    >>> len(ht)
    2
    >>> del ht["name"]
    >>> len(ht)
    1
    """

    def __init__(self, size: int = 64) -> None:
        self._size = size
        self._buckets: list[list[tuple]] = [[] for _ in range(size)]
        self._count = 0

    def _hash(self, key) -> int:
        return hash(key) % self._size

    def __setitem__(self, key, value) -> None:
        index = self._hash(key)
        bucket = self._buckets[index]

        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return

        bucket.append((key, value))
        self._count += 1

    def __getitem__(self, key):
        index = self._hash(key)
        bucket = self._buckets[index]

        for k, v in bucket:
            if k == key:
                return v

        raise KeyError(key)

    def __delitem__(self, key) -> None:
        index = self._hash(key)
        bucket = self._buckets[index]

        for i, (k, v) in enumerate(bucket):
            if k == key:
                del bucket[i]
                self._count -= 1
                return

        raise KeyError(key)

    def __len__(self) -> int:
        return self._count

    def __contains__(self, key) -> bool:
        try:
            self[key]
            return True
        except KeyError:
            return False


if __name__ == "__main__":
    import doctest
    doctest.testmod()`,
    questions: [
      {
        q: 'ハッシュテーブルの仕組みを図で説明できるか？ _hash メソッドは何をしている？',
        answer: 'キーを hash() 関数で整数に変換し、% size でバケット番号（インデックス）を決定する。例: hash("name") % 64 = 23 なら、buckets[23] にデータを格納。キーから直接アクセス位置を計算するので O(1) で検索できる。'
      },
      {
        q: 'チェイニング（連鎖法）とは何か？なぜ各バケットがリストなのか？',
        answer: '異なるキーが同じハッシュ値を持つ場合（衝突）、同じバケットに複数のキーバリューペアをリストとして保存する方法。衝突が起きてもデータを失わない。バケット内は線形探索するため、衝突が多いと O(n) に劣化する。'
      },
      {
        q: '__setitem__、__getitem__、__delitem__ を定義すると何ができるようになるか？',
        answer: 'ht["key"] = value（代入）、ht["key"]（参照）、del ht["key"]（削除）が使えるようになる。辞書と同じ構文でアクセスできる。Pythonの演算子オーバーロードの一例。'
      },
      {
        q: '__contains__ 内で self[key] と書いているが、これは何を呼び出しているか？',
        answer: 'self.__getitem__(key) を呼び出している。[] 演算子は __getitem__ に変換される。KeyError が発生したら key は存在しない → False、発生しなければ存在する → True。"key" in ht で使える。'
      }
    ]
  },
  {
    id: 'binary_tree',
    title: 'Binary Search Tree',
    category: 'データ構造',
    difficulty: 'hard',
    source: 'TheAlgorithms/Python',
    code: `from __future__ import annotations

from dataclasses import dataclass
from typing import Any


@dataclass
class TreeNode:
    value: Any
    left: TreeNode | None = None
    right: TreeNode | None = None


class BinarySearchTree:
    def __init__(self) -> None:
        self.root: TreeNode | None = None

    def insert(self, value: Any) -> None:
        if not self.root:
            self.root = TreeNode(value)
        else:
            self._insert(self.root, value)

    def _insert(self, node: TreeNode, value: Any) -> None:
        if value < node.value:
            if node.left is None:
                node.left = TreeNode(value)
            else:
                self._insert(node.left, value)
        elif value > node.value:
            if node.right is None:
                node.right = TreeNode(value)
            else:
                self._insert(node.right, value)

    def search(self, value: Any) -> bool:
        return self._search(self.root, value)

    def _search(self, node: TreeNode | None, value: Any) -> bool:
        if node is None:
            return False
        if value == node.value:
            return True
        if value < node.value:
            return self._search(node.left, value)
        return self._search(node.right, value)

    def inorder(self) -> list[Any]:
        result: list[Any] = []
        self._inorder(self.root, result)
        return result

    def _inorder(self, node: TreeNode | None, result: list) -> None:
        if node is None:
            return
        self._inorder(node.left, result)
        result.append(node.value)
        self._inorder(node.right, result)


if __name__ == "__main__":
    bst = BinarySearchTree()
    for val in [5, 3, 7, 1, 4, 6, 8]:
        bst.insert(val)
    print(bst.inorder())
    print(bst.search(4))
    print(bst.search(9))`,
    questions: [
      {
        q: '二分探索木の「左の子 < 親 < 右の子」というルールは何の利点があるか？',
        answer: '探索時に毎回半分の部分木を無視できる。目標値が現在ノードより小さければ右部分木は全て無関係。これにより平均 O(log n) で探索できる。二分探索と同じ原理をツリー構造で実現。'
      },
      {
        q: 'insert と _insert はなぜ2つのメソッドに分かれているか？',
        answer: 'insert はパブリックAPI（利用者が呼ぶ）で、root が None の特殊ケースを処理する。_insert は再帰的な内部実装で、ノードを辿って挿入位置を見つける。パブリックAPIと内部実装を分離するパターン。'
      },
      {
        q: 'inorder（中間順巡回）で要素がソート順に並ぶのはなぜか？',
        answer: '中間順は「左→自分→右」の順に訪問する。BSTでは左 < 自分 < 右なので、左部分木の全要素（自分より小さい）→ 自分 → 右部分木の全要素（自分より大きい）の順に並ぶ。これが再帰的に適用されるのでソート順になる。'
      },
      {
        q: 'この実装の最悪計算量はいくつか？どういう入力で起きるか？',
        answer: 'O(n)。ソート済みデータ [1,2,3,4,5] を順に挿入すると、各ノードが右の子だけを持つ一直線の木（偏った木）になり、事実上の連結リストと同じ。これを避けるのがAVL木や赤黒木（自己平衡二分探索木）。'
      }
    ]
  },
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATEGORY: Pythonパターン
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'decorator',
    title: 'Decorator パターン',
    category: 'Pythonパターン',
    difficulty: 'medium',
    source: 'Real-world pattern',
    code: `import functools
import time
from typing import Any, Callable


def timer(func: Callable) -> Callable:
    """Measure the execution time of a function."""

    @functools.wraps(func)
    def wrapper(*args: Any, **kwargs: Any) -> Any:
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{func.__name__}() took {elapsed:.4f}s")
        return result

    return wrapper


def retry(max_attempts: int = 3, delay: float = 1.0) -> Callable:
    """Retry a function on exception."""

    def decorator(func: Callable) -> Callable:
        @functools.wraps(func)
        def wrapper(*args: Any, **kwargs: Any) -> Any:
            last_exception = None
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as e:
                    last_exception = e
                    print(f"Attempt {attempt}/{max_attempts} failed: {e}")
                    if attempt < max_attempts:
                        time.sleep(delay)
            raise last_exception

        return wrapper

    return decorator


def cache(func: Callable) -> Callable:
    """Simple cache decorator using a dictionary."""

    memo: dict = {}

    @functools.wraps(func)
    def wrapper(*args: Any) -> Any:
        if args not in memo:
            memo[args] = func(*args)
        return memo[args]

    return wrapper


if __name__ == "__main__":
    @timer
    @cache
    def fibonacci(n: int) -> int:
        if n < 2:
            return n
        return fibonacci(n - 1) + fibonacci(n - 2)

    print(fibonacci(30))`,
    questions: [
      {
        q: '@timer は内部で何をしているか？@decorator の正体を代入文で書き直せ',
        answer: '@timer\\ndef my_func(): pass\\n\\n# は以下と完全に同じ:\\ndef my_func(): pass\\nmy_func = timer(my_func)\\n\\n@ はシンタックスシュガー。関数を別の関数に渡して、戻り値（wrapper）で元の関数を置き換える。'
      },
      {
        q: 'timer と retry の構造が違う（2層 vs 3層）のはなぜか？',
        answer: 'timer は引数なしデコレータ: @timer → timer(func) → wrapper。retry は引数ありデコレータ: @retry(3) → まず retry(3) が decorator を返す → decorator(func) → wrapper。引数を受け取るために1層多く関数をネストする必要がある。'
      },
      {
        q: 'functools.wraps(func) を省略するとどんな問題が起きるか？',
        answer: 'デコレートされた関数の __name__ が "wrapper" になり、__doc__ も失われる。デバッグ時にスタックトレースで関数名が全て wrapper と表示され、どの関数か分からなくなる。wraps は元の関数のメタデータをコピーする。'
      },
      {
        q: 'cache の memo 辞書はどこに保存されているか？関数呼び出しをまたいで保持される理由は？',
        answer: 'クロージャ。memo は cache 関数のローカル変数だが、wrapper がそれを参照している。wrapper が存在する限り memo も生き続ける。これがクロージャの仕組み: 内側の関数が外側のスコープの変数を「覚えている」。'
      }
    ]
  },
  {
    id: 'context_manager',
    title: 'Context Manager',
    category: 'Pythonパターン',
    difficulty: 'medium',
    source: 'Real-world pattern',
    code: `import os
import tempfile
import time
from contextlib import contextmanager
from typing import Generator


class FileManager:
    """A context manager for safe file handling."""

    def __init__(self, filename: str, mode: str) -> None:
        self.filename = filename
        self.mode = mode
        self.file = None

    def __enter__(self):
        self.file = open(self.filename, self.mode)
        return self.file

    def __exit__(self, exc_type, exc_val, exc_tb) -> bool:
        if self.file:
            self.file.close()
        return False


@contextmanager
def timer_context(label: str = "Block") -> Generator:
    """Measure execution time of a code block."""
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = time.perf_counter() - start
        print(f"{label} took {elapsed:.4f}s")


@contextmanager
def temporary_directory() -> Generator[str, None, None]:
    """Create and clean up a temporary directory."""
    tmpdir = tempfile.mkdtemp()
    try:
        yield tmpdir
    finally:
        for root, dirs, files in os.walk(tmpdir, topdown=False):
            for name in files:
                os.remove(os.path.join(root, name))
            for name in dirs:
                os.rmdir(os.path.join(root, name))
        os.rmdir(tmpdir)


if __name__ == "__main__":
    with timer_context("File operations"):
        with FileManager("example.txt", "w") as f:
            f.write("Context managers are powerful!\\n")

        with FileManager("example.txt", "r") as f:
            print(f.read())

    os.remove("example.txt")`,
    questions: [
      {
        q: 'with 文が実行されると __enter__ と __exit__ はどの順番で呼ばれるか？例外が起きた場合はどうなるか？',
        answer: '1. __enter__() が呼ばれ、戻り値が as の変数に入る。2. with ブロック内が実行される。3. __exit__() が必ず呼ばれる（例外が起きても）。例外情報は __exit__ の引数 (exc_type, exc_val, exc_tb) に渡される。正常終了なら全て None。'
      },
      {
        q: '@contextmanager でデコレートされた関数の yield の前後はそれぞれ何に対応するか？',
        answer: 'yield の前 = __enter__（リソース確保）。yield = with ブロック実行中（一時停止）。yield の後 = __exit__（リソース解放）。try/finally と組み合わせることで、例外時も finally の cleanup が実行される。'
      },
      {
        q: '__exit__ が return False するとどうなるか？True を返す場合との違いは？',
        answer: 'False: with ブロック内で発生した例外を再送出（呼び出し元に伝播）する。True: 例外を握りつぶす（なかったことにする）。通常は False を返すべき。例外を無視するのは危険で、バグを隠す原因になる。'
      },
      {
        q: 'temporary_directory が os.walk で topdown=False にしているのはなぜか？',
        answer: 'ディレクトリを削除するには中身が空でなければならない。topdown=False にすると最も深いファイル/ディレクトリから順に処理される（ボトムアップ）。先に子を削除してから親を削除する必要があるため。'
      }
    ]
  },
  {
    id: 'generator',
    title: 'Generator / Iterator',
    category: 'Pythonパターン',
    difficulty: 'medium',
    source: 'Real-world pattern',
    code: `from typing import Generator, Iterator


def countdown(n: int) -> Generator[int, None, None]:
    """
    >>> list(countdown(5))
    [5, 4, 3, 2, 1]
    """
    while n > 0:
        yield n
        n -= 1


def fibonacci_gen() -> Generator[int, None, None]:
    """
    Infinite fibonacci generator.

    >>> fib = fibonacci_gen()
    >>> [next(fib) for _ in range(8)]
    [0, 1, 1, 2, 3, 5, 8, 13]
    """
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b


def chunk(iterable, size: int) -> Generator[list, None, None]:
    """
    Split an iterable into chunks of given size.

    >>> list(chunk(range(10), 3))
    [[0, 1, 2], [3, 4, 5], [6, 7, 8], [9]]
    """
    batch = []
    for item in iterable:
        batch.append(item)
        if len(batch) == size:
            yield batch
            batch = []
    if batch:
        yield batch


def read_large_file(filepath: str) -> Generator[str, None, None]:
    """Read a file line by line without loading it all into memory."""
    with open(filepath) as f:
        for line in f:
            yield line.rstrip("\\n")


if __name__ == "__main__":
    for n in countdown(3):
        print(n)

    fib = fibonacci_gen()
    for _ in range(10):
        print(next(fib), end=" ")
    print()

    for batch in chunk(range(10), 3):
        print(batch)`,
    questions: [
      {
        q: 'ジェネレータ関数と通常の関数の違いは何か？yield と return の違いは？',
        answer: 'yield がある関数はジェネレータ関数。呼び出すとジェネレータオブジェクトを返す（すぐには実行されない）。return は関数を終了して値を返す。yield は値を返して関数を「一時停止」し、次の next() 呼び出しで続きから実行する。状態が保持される。'
      },
      {
        q: 'fibonacci_gen は while True で無限ループしているのに、なぜプログラムが止まらないのか？',
        answer: 'yield で毎回一時停止するため。next(fib) を呼ぶたびに1つの値を返して停止する。呼び出し側が next() を呼ばなければ実行は進まない。必要な分だけ値を生成する「遅延評価」の仕組み。'
      },
      {
        q: 'chunk 関数の最後の if batch: yield batch はなぜ必要か？',
        answer: 'データ数がchunkサイズで割り切れない場合の端数を処理する。例: range(10) を3つずつ分けると [0,1,2], [3,4,5], [6,7,8] まではループ内の yield で出力されるが、残り [9] はループ後の if batch で出力する。これがないと最後の端数が捨てられる。'
      },
      {
        q: 'ジェネレータを使うメモリ上の利点は何か？list(range(1000000)) との違いは？',
        answer: 'list(range(1000000)) は100万個の要素をメモリに一度に保持する。ジェネレータは1つずつ生成して消費するので、メモリ使用量は要素数に関係なく一定（O(1)）。巨大なファイルやデータベースの結果を処理する時に不可欠。'
      }
    ]
  },
  {
    id: 'list_comprehension',
    title: 'リスト内包表記パターン集',
    category: 'Pythonパターン',
    difficulty: 'easy',
    source: 'Pythonic idioms',
    code: `def squares(n: int) -> list[int]:
    """
    >>> squares(5)
    [0, 1, 4, 9, 16]
    """
    return [x ** 2 for x in range(n)]


def even_numbers(numbers: list[int]) -> list[int]:
    """
    >>> even_numbers([1, 2, 3, 4, 5, 6])
    [2, 4, 6]
    """
    return [x for x in numbers if x % 2 == 0]


def flatten(nested: list[list]) -> list:
    """
    >>> flatten([[1, 2], [3, 4], [5]])
    [1, 2, 3, 4, 5]
    """
    return [item for sublist in nested for item in sublist]


def word_lengths(sentence: str) -> dict[str, int]:
    """
    >>> word_lengths("I love Python")
    {'I': 1, 'love': 4, 'Python': 6}
    """
    return {word: len(word) for word in sentence.split()}


def unique_chars(text: str) -> set[str]:
    """
    >>> sorted(unique_chars("hello"))
    ['e', 'h', 'l', 'o']
    """
    return {char for char in text.lower() if char.isalpha()}


def matrix_transpose(matrix: list[list[int]]) -> list[list[int]]:
    """
    >>> matrix_transpose([[1, 2, 3], [4, 5, 6]])
    [[1, 4], [2, 5], [3, 6]]
    """
    return [[row[i] for row in matrix] for i in range(len(matrix[0]))]


if __name__ == "__main__":
    import doctest
    doctest.testmod()`,
    questions: [
      {
        q: 'flatten のネストした内包表記 [item for sublist in nested for item in sublist] の読み順はどうなるか？',
        answer: '左から右に読む。外側の for が先: for sublist in nested、次に内側: for item in sublist。通常のforループに展開すると:\\nfor sublist in nested:\\n    for item in sublist:\\n        result.append(item)\\nとなる。内包表記の for の順序は、通常のネストしたforループと同じ。'
      },
      {
        q: '辞書内包表記 {word: len(word) for word in ...} とリスト内包表記の違いは？',
        answer: '[] の代わりに {} を使い、要素を key: value の形式で書く。結果は辞書（dict）になる。集合内包表記も {} だが、: がないのが違い。{x for x in ...} → set、{k: v for ...} → dict。'
      },
      {
        q: 'matrix_transpose はなぜ内包表記がネストしているのか？何をしているか図示せよ',
        answer: '外側 [... for i in range(列数)]: 各列番号について。内側 [row[i] for row in matrix]: 全行からi列目を集める。\\n[[1,2,3],[4,5,6]] → i=0: [1,4], i=1: [2,5], i=2: [3,6]\\n行と列を入れ替える操作。zip(*matrix) でも同じことができる。'
      }
    ]
  },
  {
    id: 'error_handling',
    title: 'エラーハンドリングパターン',
    category: 'Pythonパターン',
    difficulty: 'easy',
    source: 'Real-world pattern',
    code: `class ValidationError(Exception):
    """Custom exception for validation failures."""

    def __init__(self, field: str, message: str) -> None:
        self.field = field
        self.message = message
        super().__init__(f"{field}: {message}")


def validate_age(age: int) -> int:
    """
    >>> validate_age(25)
    25
    >>> validate_age(-1)
    Traceback (most recent call last):
        ...
    ValidationError: age: Must be between 0 and 150
    """
    if not 0 <= age <= 150:
        raise ValidationError("age", "Must be between 0 and 150")
    return age


def safe_divide(a: float, b: float) -> float | None:
    """
    >>> safe_divide(10, 3)
    3.3333333333333335
    >>> safe_divide(10, 0) is None
    True
    """
    try:
        return a / b
    except ZeroDivisionError:
        return None


def parse_config(data: dict) -> dict:
    """
    >>> parse_config({"host": "localhost", "port": "8080"})
    {'host': 'localhost', 'port': 8080}
    >>> parse_config({"host": "localhost"})
    {'host': 'localhost', 'port': 3000}
    """
    host = data.get("host", "localhost")
    try:
        port = int(data.get("port", "3000"))
    except (ValueError, TypeError):
        port = 3000
    return {"host": host, "port": port}


def read_json_file(filepath: str) -> dict | None:
    """Read and parse a JSON file, returning None on any error."""
    import json

    try:
        with open(filepath) as f:
            return json.load(f)
    except FileNotFoundError:
        print(f"File not found: {filepath}")
    except json.JSONDecodeError as e:
        print(f"Invalid JSON in {filepath}: {e}")
    except PermissionError:
        print(f"Permission denied: {filepath}")
    return None


if __name__ == "__main__":
    import doctest
    doctest.testmod()`,
    questions: [
      {
        q: 'カスタム例外 ValidationError を作る利点は何か？ValueError を使わないのはなぜ？',
        answer: '1. field 属性で「どのフィールドが不正か」を保持できる。2. except ValidationError と except ValueError を区別でき、バリデーションエラーだけをキャッチできる。3. API利用者にとって何が起きたか明確。汎用的な ValueError だと原因の特定が難しい。'
      },
      {
        q: 'except で複数の例外を (ValueError, TypeError) とタプルで書く意味は？',
        answer: 'どちらの例外が発生しても同じ処理をしたい場合にまとめて書ける。data.get("port") が None の場合は int(None) で TypeError、"abc" の場合は int("abc") で ValueError が発生する。両方をキャッチして同じデフォルト値を使う。'
      },
      {
        q: 'safe_divide のように None を返すパターンと、例外を投げるパターン、それぞれいつ使うべきか？',
        answer: 'None を返す: 失敗が「通常起こりうる」場合（ファイルが見つからない、キーが存在しない等）。例外を投げる: 失敗が「プログラミングエラー」や「復帰不可能な状態」の場合。呼び出し側が毎回 None チェックする必要があるのはAPI設計として煩雑なこともある。'
      },
      {
        q: 'super().__init__() の呼び出しは何をしているか？省略するとどうなるか？',
        answer: '親クラス Exception の __init__ を呼び、エラーメッセージを設定する。省略すると str(error) でメッセージが表示されない、traceback のメッセージが空になるなどの問題が起きる。カスタム例外では必ず super().__init__() を呼ぶべき。'
      }
    ]
  },
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATEGORY: 設計パターン
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'observer',
    title: 'Observer パターン',
    category: '設計パターン',
    difficulty: 'medium',
    source: 'Design Patterns',
    code: `from __future__ import annotations

from abc import ABC, abstractmethod
from typing import Any


class Event:
    def __init__(self, name: str, data: Any = None) -> None:
        self.name = name
        self.data = data


class Observer(ABC):
    @abstractmethod
    def update(self, event: Event) -> None:
        pass


class EventEmitter:
    def __init__(self) -> None:
        self._listeners: dict[str, list[Observer]] = {}

    def on(self, event_name: str, observer: Observer) -> None:
        if event_name not in self._listeners:
            self._listeners[event_name] = []
        self._listeners[event_name].append(observer)

    def off(self, event_name: str, observer: Observer) -> None:
        if event_name in self._listeners:
            self._listeners[event_name].remove(observer)

    def emit(self, event: Event) -> None:
        for observer in self._listeners.get(event.name, []):
            observer.update(event)


class Logger(Observer):
    def update(self, event: Event) -> None:
        print(f"[LOG] {event.name}: {event.data}")


class EmailNotifier(Observer):
    def __init__(self, address: str) -> None:
        self.address = address

    def update(self, event: Event) -> None:
        print(f"[EMAIL -> {self.address}] {event.name}: {event.data}")


if __name__ == "__main__":
    emitter = EventEmitter()
    logger = Logger()
    notifier = EmailNotifier("admin@example.com")

    emitter.on("user_login", logger)
    emitter.on("user_login", notifier)
    emitter.on("error", logger)

    emitter.emit(Event("user_login", {"user": "alice"}))
    emitter.emit(Event("error", "Database connection failed"))`,
    questions: [
      {
        q: 'Observer パターンはどういう問題を解決するか？使わない場合どうなる？',
        answer: '「あるイベントが起きたら複数のコンポーネントに通知したい」問題を解決する。使わないと、EventEmitter が Logger や EmailNotifier を直接知っている必要があり、新しい通知先を追加するたびに EventEmitter を修正する必要がある（密結合）。Observer パターンで疎結合を実現。'
      },
      {
        q: 'ABC と @abstractmethod は何をしているか？なぜ必要か？',
        answer: 'ABC (Abstract Base Class) は抽象基底クラス。@abstractmethod がついたメソッドは、サブクラスで必ずオーバーライドしないとインスタンス化できない。Observer を直接インスタンス化すると TypeError になる。「update メソッドを実装するのがルール」という契約を強制する。'
      },
      {
        q: 'self._listeners.get(event.name, []) の第2引数 [] は何か？',
        answer: 'dict.get(key, default) は key が存在しない時に default を返す。[] は「リスナーが登録されていないイベント名の場合、空リストを返す」。これにより KeyError を避けて安全に for ループを回せる。'
      },
      {
        q: 'この設計を JavaScript のイベントリスナー (addEventListener) と比較するとどう対応するか？',
        answer: 'emitter.on("user_login", logger) ≒ element.addEventListener("click", handler)。emitter.emit(Event("user_login", data)) ≒ element.dispatchEvent(new Event("click"))。emitter.off() ≒ removeEventListener()。本質的に同じパターン。Node.js の EventEmitter もこれと同じ設計。'
      }
    ]
  },
  {
    id: 'strategy',
    title: 'Strategy パターン',
    category: '設計パターン',
    difficulty: 'medium',
    source: 'Design Patterns',
    code: `from abc import ABC, abstractmethod
from typing import Callable


class SortStrategy(ABC):
    @abstractmethod
    def sort(self, data: list) -> list:
        pass


class BubbleSort(SortStrategy):
    def sort(self, data: list) -> list:
        arr = data.copy()
        n = len(arr)
        for i in range(n):
            for j in range(0, n - i - 1):
                if arr[j] > arr[j + 1]:
                    arr[j], arr[j + 1] = arr[j + 1], arr[j]
        return arr


class QuickSort(SortStrategy):
    def sort(self, data: list) -> list:
        if len(data) < 2:
            return data
        pivot = data[len(data) // 2]
        left = [x for x in data if x < pivot]
        mid = [x for x in data if x == pivot]
        right = [x for x in data if x > pivot]
        return self.sort(left) + mid + self.sort(right)


class Sorter:
    def __init__(self, strategy: SortStrategy) -> None:
        self._strategy = strategy

    @property
    def strategy(self) -> SortStrategy:
        return self._strategy

    @strategy.setter
    def strategy(self, strategy: SortStrategy) -> None:
        self._strategy = strategy

    def sort(self, data: list) -> list:
        return self._strategy.sort(data)


# Alternative: function-based strategy
def sort_with(data: list, key: Callable = None, reverse: bool = False) -> list:
    """
    >>> sort_with([3, 1, 4, 1, 5])
    [1, 1, 3, 4, 5]
    >>> sort_with(["banana", "apple", "cherry"], key=len)
    ['apple', 'banana', 'cherry']
    """
    return sorted(data, key=key, reverse=reverse)


if __name__ == "__main__":
    data = [64, 34, 25, 12, 22, 11, 90]

    sorter = Sorter(BubbleSort())
    print(f"Bubble: {sorter.sort(data)}")

    sorter.strategy = QuickSort()
    print(f"Quick:  {sorter.sort(data)}")`,
    questions: [
      {
        q: 'Strategy パターンの本質は何か？if/elif で分岐する場合と比べた利点は？',
        answer: 'アルゴリズムを独立したクラスに分離し、実行時に差し替え可能にするパターン。if/elif だと新しい戦略を追加するたびに既存コードを修正する必要がある（開放閉鎖原則違反）。Strategy パターンなら新しいクラスを追加するだけで良い。'
      },
      {
        q: '@property と @strategy.setter は何をしているか？直接 self.strategy = ... と書く場合との違いは？',
        answer: '@property: strategy をメソッドではなく属性のようにアクセスできる（sorter.strategy で呼べる）。@setter: 代入時にバリデーションや追加処理を挟める。直接属性にすると、不正な値（SortStrategyでないオブジェクト）を設定されても検出できない。'
      },
      {
        q: 'クラスベースの Strategy と関数ベースの sort_with、それぞれいつ使うべきか？',
        answer: 'クラスベース: 戦略が状態を持つ場合、複数メソッドが必要な場合、型チェックで安全性を確保したい場合。関数ベース: Pythonでは関数がファーストクラスオブジェクトなので、単純なケースでは関数を渡す方がシンプル。sorted(data, key=len) のように。Pythonでは関数ベースが好まれることが多い。'
      }
    ]
  },
  {
    id: 'singleton',
    title: 'Singleton パターン',
    category: '設計パターン',
    difficulty: 'easy',
    source: 'Design Patterns',
    code: `from threading import Lock


class SingletonMeta(type):
    """Thread-safe Singleton metaclass."""

    _instances: dict = {}
    _lock: Lock = Lock()

    def __call__(cls, *args, **kwargs):
        with cls._lock:
            if cls not in cls._instances:
                instance = super().__call__(*args, **kwargs)
                cls._instances[cls] = instance
        return cls._instances[cls]


class Database(metaclass=SingletonMeta):
    """
    >>> db1 = Database("localhost")
    >>> db2 = Database("remotehost")
    >>> db1 is db2
    True
    >>> db1.host
    'localhost'
    """

    def __init__(self, host: str = "localhost") -> None:
        self.host = host
        self._connection = None

    def connect(self) -> str:
        if not self._connection:
            self._connection = f"Connected to {self.host}"
        return self._connection

    def query(self, sql: str) -> str:
        return f"Executing '{sql}' on {self.host}"


# Simpler alternative: module-level singleton
class _AppConfig:
    def __init__(self) -> None:
        self.debug = False
        self.version = "1.0.0"

    def __repr__(self) -> str:
        return f"AppConfig(debug={self.debug}, v={self.version})"


config = _AppConfig()


if __name__ == "__main__":
    db1 = Database("localhost")
    db2 = Database("remotehost")
    print(f"Same instance: {db1 is db2}")
    print(db1.connect())

    print(config)
    config.debug = True
    print(config)`,
    questions: [
      {
        q: 'Singleton パターンは何を保証するか？なぜ Database で使うのか？',
        answer: 'アプリケーション全体でクラスのインスタンスが1つだけであることを保証する。データベース接続は複数作ると資源を浪費する。1つの接続を共有することで効率的にリソースを管理する。設定オブジェクトやログ機能にも使われる。'
      },
      {
        q: 'metaclass とは何か？SingletonMeta の __call__ はいつ呼ばれるか？',
        answer: 'metaclass はクラスの「型」。通常のクラスが type のインスタンスであるように、Database は SingletonMeta のインスタンス。__call__ は Database() とクラスを呼び出した時（インスタンス化しようとした時）に呼ばれる。ここでインスタンスの生成を制御している。'
      },
      {
        q: 'Lock を使っている理由は？マルチスレッドで Lock がないとどうなるか？',
        answer: '2つのスレッドが同時に Database() を呼ぶと、両方とも _instances にまだないと判定し、2つのインスタンスを作ってしまう（レースコンディション）。Lock で排他制御することで、一度に1つのスレッドだけがインスタンス生成を行える。'
      },
      {
        q: 'モジュールレベルのシングルトン（config = _AppConfig()）の方がシンプルだが、metaclass 版との違いは？',
        answer: 'モジュールレベル: Pythonのモジュールは一度だけ読み込まれるので、config は自然にシングルトンになる。シンプルで十分なケースが多い。metaclass版: クラスを呼び出すたびに同じインスタンスを返す。テスト時のモック差し替えやサブクラス化に対応しやすい。Pythonでは通常モジュールレベルで十分。'
      }
    ]
  },
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  // CATEGORY: 実践的なコード
  // ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  {
    id: 'cli_tool',
    title: 'CLIツール（argparse）',
    category: '実践',
    difficulty: 'medium',
    source: 'Real-world pattern',
    code: `import argparse
import sys
from pathlib import Path


def count_lines(filepath: Path) -> dict:
    """Count lines, words, and characters in a file."""
    text = filepath.read_text(encoding="utf-8")
    lines = text.splitlines()
    words = text.split()
    return {
        "lines": len(lines),
        "words": len(words),
        "chars": len(text),
    }


def format_output(filepath: str, counts: dict, show: set) -> str:
    parts = []
    if "lines" in show:
        parts.append(f"{counts['lines']:>8}")
    if "words" in show:
        parts.append(f"{counts['words']:>8}")
    if "chars" in show:
        parts.append(f"{counts['chars']:>8}")
    parts.append(f" {filepath}")
    return "".join(parts)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Count lines, words, and characters in files."
    )
    parser.add_argument("files", nargs="+", type=Path, help="Files to process")
    parser.add_argument("-l", "--lines", action="store_true", help="Count lines")
    parser.add_argument("-w", "--words", action="store_true", help="Count words")
    parser.add_argument("-c", "--chars", action="store_true", help="Count chars")

    args = parser.parse_args(argv)

    show = set()
    if args.lines:
        show.add("lines")
    if args.words:
        show.add("words")
    if args.chars:
        show.add("chars")
    if not show:
        show = {"lines", "words", "chars"}

    for filepath in args.files:
        if not filepath.exists():
            print(f"Error: {filepath} not found", file=sys.stderr)
            continue
        counts = count_lines(filepath)
        print(format_output(str(filepath), counts, show))

    return 0


if __name__ == "__main__":
    sys.exit(main())`,
    questions: [
      {
        q: 'argparse は何をしているか？sys.argv を直接使う場合との違いは？',
        answer: 'argparse はコマンドライン引数をパースするライブラリ。--help の自動生成、型変換、バリデーション、短縮オプション (-l) を自動処理する。sys.argv は生の文字列リストなので、これらを全て自分で実装する必要がある。'
      },
      {
        q: 'main(argv: list[str] | None = None) でデフォルト引数を None にしている理由は？',
        answer: 'テスタビリティ。通常実行時は argv=None で sys.argv を使うが、テスト時には main(["file.txt", "-l"]) のように引数を渡せる。parse_args(None) は sys.argv[1:] を使い、parse_args(["..."]) は渡されたリストを使う。'
      },
      {
        q: 'Path オブジェクトを使う利点は？文字列のファイルパスとの違いは？',
        answer: 'Path はファイルパス操作のためのオブジェクト。path.exists(), path.read_text(), path.suffix などのメソッドが使え、os.path.join の代わりに / 演算子で結合できる（Path("dir") / "file.txt"）。OSの違いも自動吸収する。'
      },
      {
        q: 'sys.exit(main()) はなぜ main の戻り値を exit に渡しているのか？',
        answer: 'Unix の慣習で、プログラムの終了コード 0 は成功、非0はエラー。main() が 0 を返せば正常終了、1 を返せばエラーとしてシェルに伝わる。他のプログラムやシェルスクリプトから実行結果を判定できる（if my_tool; then ... fi）。'
      }
    ]
  },
  {
    id: 'http_client',
    title: 'HTTP クライアント',
    category: '実践',
    difficulty: 'medium',
    source: 'Real-world pattern',
    code: `import json
import urllib.request
import urllib.error
from dataclasses import dataclass, field
from typing import Any


@dataclass
class Response:
    status_code: int
    body: str
    headers: dict = field(default_factory=dict)

    @property
    def json(self) -> Any:
        return json.loads(self.body)

    @property
    def ok(self) -> bool:
        return 200 <= self.status_code < 300


class HttpClient:
    """A simple HTTP client using only stdlib."""

    def __init__(self, base_url: str = "", timeout: int = 30) -> None:
        self.base_url = base_url.rstrip("/")
        self.timeout = timeout
        self._default_headers = {
            "User-Agent": "PythonHttpClient/1.0",
            "Accept": "application/json",
        }

    def get(self, path: str, headers: dict | None = None) -> Response:
        return self._request("GET", path, headers=headers)

    def post(self, path: str, data: dict | None = None,
             headers: dict | None = None) -> Response:
        return self._request("POST", path, data=data, headers=headers)

    def _request(self, method: str, path: str,
                 data: dict | None = None,
                 headers: dict | None = None) -> Response:
        url = f"{self.base_url}/{path.lstrip('/')}"
        all_headers = {**self._default_headers, **(headers or {})}

        body = None
        if data is not None:
            body = json.dumps(data).encode("utf-8")
            all_headers["Content-Type"] = "application/json"

        req = urllib.request.Request(
            url, data=body, headers=all_headers, method=method
        )

        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as resp:
                return Response(
                    status_code=resp.status,
                    body=resp.read().decode("utf-8"),
                    headers=dict(resp.headers),
                )
        except urllib.error.HTTPError as e:
            return Response(
                status_code=e.code,
                body=e.read().decode("utf-8"),
                headers=dict(e.headers),
            )


if __name__ == "__main__":
    client = HttpClient("https://httpbin.org")
    resp = client.get("/get")
    print(f"Status: {resp.status_code}")
    print(f"OK: {resp.ok}")`,
    questions: [
      {
        q: '@dataclass の field(default_factory=dict) はなぜ必要か？headers: dict = {} ではダメか？',
        answer: 'Pythonでデフォルト引数にミュータブルなオブジェクト（dict, list）を使うと、全インスタンスで同じオブジェクトを共有してしまう（よくあるバグ）。default_factory=dict は毎回新しい dict を作成する。これは関数のデフォルト引数 def f(x=[]) の問題と同じ。'
      },
      {
        q: '{**self._default_headers, **(headers or {})} は何をしているか？',
        answer: '辞書のアンパック/マージ。** で辞書を展開し、新しい辞書にまとめる。後の辞書が同じキーを上書きするので、ユーザー指定のヘッダーがデフォルトを上書きする。headers or {} は headers が None の時に空辞書を使うイディオム。'
      },
      {
        q: '@property で定義した json と ok はなぜメソッドではなくプロパティにしているのか？',
        answer: 'resp.json() ではなく resp.json、resp.ok() ではなく resp.ok のように属性としてアクセスできる。計算結果を属性のように見せたい時に使う。json は body をパースするだけ、ok はステータスコードを判定するだけなので、メソッド呼び出しの () が不要な方が自然。'
      }
    ]
  },
  {
    id: 'file_processor',
    title: 'CSV/JSONファイル処理',
    category: '実践',
    difficulty: 'easy',
    source: 'Real-world pattern',
    code: `import csv
import json
from pathlib import Path
from typing import Any


def read_csv(filepath: str | Path) -> list[dict[str, str]]:
    """
    Read a CSV file and return a list of dictionaries.

    >>> import tempfile, os
    >>> with tempfile.NamedTemporaryFile(mode='w', suffix='.csv', delete=False) as f:
    ...     _ = f.write("name,age\\nalice,30\\nbob,25\\n")
    ...     path = f.name
    >>> read_csv(path)
    [{'name': 'alice', 'age': '30'}, {'name': 'bob', 'age': '25'}]
    >>> os.unlink(path)
    """
    with open(filepath, newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        return list(reader)


def write_csv(filepath: str | Path, data: list[dict], fieldnames: list[str] | None = None) -> None:
    """Write a list of dictionaries to a CSV file."""
    if not data:
        return
    if fieldnames is None:
        fieldnames = list(data[0].keys())

    with open(filepath, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fieldnames)
        writer.writeheader()
        writer.writerows(data)


def read_json(filepath: str | Path) -> Any:
    """Read and parse a JSON file."""
    with open(filepath, encoding="utf-8") as f:
        return json.load(f)


def write_json(filepath: str | Path, data: Any, indent: int = 2) -> None:
    """Write data to a JSON file with pretty formatting."""
    with open(filepath, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=indent, ensure_ascii=False)


def csv_to_json(csv_path: str | Path, json_path: str | Path) -> int:
    """
    Convert a CSV file to JSON format.
    Returns the number of records converted.
    """
    data = read_csv(csv_path)
    write_json(json_path, data)
    return len(data)


if __name__ == "__main__":
    sample_data = [
        {"name": "Alice", "age": "30", "city": "Tokyo"},
        {"name": "Bob", "age": "25", "city": "Osaka"},
        {"name": "Charlie", "age": "35", "city": "Kyoto"},
    ]

    write_csv("sample.csv", sample_data)
    print("CSV written")

    records = read_csv("sample.csv")
    print(f"Read {len(records)} records: {records}")

    count = csv_to_json("sample.csv", "sample.json")
    print(f"Converted {count} records to JSON")

    Path("sample.csv").unlink()
    Path("sample.json").unlink()`,
    questions: [
      {
        q: 'csv.DictReader と csv.reader の違いは何か？DictReader の利点は？',
        answer: 'csv.reader は各行をリスト（["alice", "30"]）で返す。DictReader はヘッダー行をキーとした辞書（{"name": "alice", "age": "30"}）で返す。DictReader の方がカラム名でアクセスでき、列の順序に依存しないコードが書ける。'
      },
      {
        q: 'open() で newline="" を指定している理由は？',
        answer: 'csv モジュールの仕様。csv モジュール自身が改行コードを処理するため、open() が改行を変換しないように newline="" を指定する。これがないとWindows環境で空行が挿入される問題が起きる。'
      },
      {
        q: 'ensure_ascii=False は何をしているか？',
        answer: 'デフォルトでは json.dump は非ASCII文字（日本語など）を \\uXXXX にエスケープする。ensure_ascii=False にすると「東京」がそのまま「東京」と出力される。人が読むJSONファイルでは通常 False にする。'
      }
    ]
  },
  {
    id: 'async_basic',
    title: 'async/await 基礎',
    category: '実践',
    difficulty: 'hard',
    source: 'Real-world pattern',
    code: `import asyncio
from typing import Any


async def fetch_data(url: str, delay: float = 1.0) -> dict[str, Any]:
    """Simulate fetching data from a URL."""
    print(f"Fetching {url}...")
    await asyncio.sleep(delay)
    return {"url": url, "status": 200, "data": f"Response from {url}"}


async def fetch_all(urls: list[str]) -> list[dict]:
    """Fetch multiple URLs concurrently."""
    tasks = [fetch_data(url) for url in urls]
    results = await asyncio.gather(*tasks)
    return list(results)


async def process_with_semaphore(urls: list[str], max_concurrent: int = 3) -> list[dict]:
    """Fetch with concurrency limit."""
    semaphore = asyncio.Semaphore(max_concurrent)

    async def limited_fetch(url: str) -> dict:
        async with semaphore:
            return await fetch_data(url)

    tasks = [limited_fetch(url) for url in urls]
    return list(await asyncio.gather(*tasks))


async def timeout_example() -> str | None:
    """Demonstrate timeout handling."""
    try:
        result = await asyncio.wait_for(fetch_data("slow.api", delay=5.0), timeout=2.0)
        return result
    except asyncio.TimeoutError:
        print("Request timed out!")
        return None


async def main() -> None:
    urls = [
        "https://api.example.com/users",
        "https://api.example.com/posts",
        "https://api.example.com/comments",
    ]

    print("=== Sequential ===")
    for url in urls:
        result = await fetch_data(url, delay=0.5)
        print(f"  Got: {result['url']}")

    print("\\n=== Concurrent ===")
    results = await fetch_all(urls)
    for r in results:
        print(f"  Got: {r['url']}")

    print("\\n=== With Semaphore ===")
    results = await process_with_semaphore(urls, max_concurrent=2)
    for r in results:
        print(f"  Got: {r['url']}")

    print("\\n=== Timeout ===")
    await timeout_example()


if __name__ == "__main__":
    asyncio.run(main())`,
    questions: [
      {
        q: 'async def と通常の def の違いは何か？await は何をしているか？',
        answer: 'async def はコルーチン関数を定義する。呼び出すとコルーチンオブジェクトを返す（すぐには実行されない）。await はコルーチンの完了を待つが、待っている間に他のコルーチンを実行できる（非同期）。通常の関数は await できない。'
      },
      {
        q: 'asyncio.gather は何をしているか？順次実行と比べた利点は？',
        answer: '複数のコルーチンを同時に実行し、全ての結果をまとめて返す。3つのAPIリクエスト（各1秒）を順次実行すると3秒かかるが、gather で同時実行すると約1秒で済む。I/O待ちの間に他のタスクが進むため。'
      },
      {
        q: 'Semaphore は何のために使うか？gather だけでは不十分なケースとは？',
        answer: '同時実行数を制限する。例えば1000個のURLを同時にリクエストするとサーバーに負荷がかかったり、接続数制限に引っかかる。Semaphore(3) で同時に3つまでに制限する。レート制限やリソース保護に必要。'
      },
      {
        q: 'asyncio.run(main()) は何をしているか？なぜ直接 main() と書けないのか？',
        answer: 'asyncio.run() はイベントループを作成し、コルーチンを実行し、完了後にループを閉じる。main() だけだとコルーチンオブジェクトが作られるだけで実行されない。イベントループがコルーチンのスケジューリングを担当する。Pythonのエントリーポイントは同期的なので、非同期の世界への橋渡しが必要。'
      }
    ]
  },
  {
    id: 'testing',
    title: 'テストの書き方（pytest）',
    category: '実践',
    difficulty: 'easy',
    source: 'Real-world pattern',
    code: `import pytest


def add(a: int, b: int) -> int:
    return a + b


def divide(a: float, b: float) -> float:
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b


def is_palindrome(text: str) -> bool:
    cleaned = "".join(c.lower() for c in text if c.isalnum())
    return cleaned == cleaned[::-1]


class Calculator:
    def __init__(self) -> None:
        self.history: list[str] = []

    def calculate(self, expr: str) -> float:
        result = eval(expr)
        self.history.append(f"{expr} = {result}")
        return result


# === Tests ===

class TestAdd:
    def test_positive_numbers(self):
        assert add(2, 3) == 5

    def test_negative_numbers(self):
        assert add(-1, -1) == -2

    def test_zero(self):
        assert add(0, 0) == 0


class TestDivide:
    def test_normal_division(self):
        assert divide(10, 3) == pytest.approx(3.333, rel=1e-2)

    def test_divide_by_zero(self):
        with pytest.raises(ValueError, match="Cannot divide by zero"):
            divide(10, 0)


class TestPalindrome:
    @pytest.mark.parametrize("text,expected", [
        ("racecar", True),
        ("hello", False),
        ("A man a plan a canal Panama", True),
        ("", True),
    ])
    def test_palindrome(self, text, expected):
        assert is_palindrome(text) == expected


@pytest.fixture
def calculator():
    return Calculator()


class TestCalculator:
    def test_simple_expression(self, calculator):
        assert calculator.calculate("2 + 3") == 5

    def test_history(self, calculator):
        calculator.calculate("1 + 1")
        calculator.calculate("2 * 3")
        assert len(calculator.history) == 2
        assert calculator.history[0] == "1 + 1 = 2"`,
    questions: [
      {
        q: 'pytest.approx はなぜ必要か？== で直接比較しないのはなぜ？',
        answer: '浮動小数点数は正確に表現できない場合がある（0.1 + 0.2 != 0.3）。pytest.approx は誤差を許容した比較を行う。rel=1e-2 は相対誤差1%まで許容する意味。'
      },
      {
        q: '@pytest.fixture はどういう仕組みか？テストメソッドの引数 calculator はどこから来るのか？',
        answer: 'fixture はテストの「前準備」を定義する。pytest がテストメソッドの引数名を見て、同名の fixture 関数を自動的に呼び出し、その戻り値を引数として渡す（依存性注入）。各テストで新しい Calculator が作られるので、テスト間の影響がない。'
      },
      {
        q: '@pytest.mark.parametrize は何をしているか？使わない場合との違いは？',
        answer: '同じテスト関数を異なるパラメータで繰り返し実行する。4つのテストケースが自動的に4つの独立したテストとして実行される。使わないと test_racecar, test_hello... と個別にメソッドを書く必要がある。DRY原則。'
      },
      {
        q: 'with pytest.raises(ValueError, match="...") は何をしているか？',
        answer: 'with ブロック内で ValueError が発生することを「期待する」テスト。例外が発生しなければテスト失敗。match で例外メッセージが正規表現にマッチすることも検証する。エラーハンドリングが正しく動作することを確認するテスト。'
      }
    ]
  },
  {
    id: 'dataclass_advanced',
    title: 'dataclass 活用パターン',
    category: '実践',
    difficulty: 'medium',
    source: 'Real-world pattern',
    code: `from dataclasses import dataclass, field, asdict
from datetime import datetime
from typing import Self


@dataclass
class Point:
    x: float
    y: float

    def distance_to(self, other: Self) -> float:
        return ((self.x - other.x) ** 2 + (self.y - other.y) ** 2) ** 0.5

    def __add__(self, other: Self) -> Self:
        return Point(self.x + other.x, self.y + other.y)


@dataclass(frozen=True)
class Color:
    r: int
    g: int
    b: int

    def hex(self) -> str:
        return f"#{self.r:02x}{self.g:02x}{self.b:02x}"


@dataclass
class Task:
    title: str
    done: bool = False
    tags: list[str] = field(default_factory=list)
    created_at: str = field(default_factory=lambda: datetime.now().isoformat())

    def complete(self) -> None:
        self.done = True

    def add_tag(self, tag: str) -> None:
        if tag not in self.tags:
            self.tags.append(tag)


@dataclass
class TaskList:
    name: str
    tasks: list[Task] = field(default_factory=list)

    def add(self, title: str) -> Task:
        task = Task(title=title)
        self.tasks.append(task)
        return task

    @property
    def pending(self) -> list[Task]:
        return [t for t in self.tasks if not t.done]

    @property
    def completed(self) -> list[Task]:
        return [t for t in self.tasks if t.done]

    def to_dict(self) -> dict:
        return asdict(self)


if __name__ == "__main__":
    p1 = Point(0, 0)
    p2 = Point(3, 4)
    print(f"Distance: {p1.distance_to(p2)}")
    print(f"Sum: {p1 + p2}")

    red = Color(255, 0, 0)
    print(f"Red hex: {red.hex()}")

    todo = TaskList("My Tasks")
    t1 = todo.add("Learn Python")
    t1.add_tag("study")
    t2 = todo.add("Write tests")
    t1.complete()
    print(f"Pending: {len(todo.pending)}, Done: {len(todo.completed)}")`,
    questions: [
      {
        q: '@dataclass が自動生成するメソッドは何か？自分で書く場合との違いは？',
        answer: '__init__, __repr__, __eq__ を自動生成。frozen=True なら __hash__ も生成。手書きだと各属性を self.x = x と書き、__repr__ で f"Point(x={self.x}, y={self.y})" と書く必要がある。dataclass はボイラープレートを削減する。'
      },
      {
        q: 'frozen=True の Color と通常の Point の違いは何か？いつ frozen を使うか？',
        answer: 'frozen=True のインスタンスは変更不可（イミュータブル）。color.r = 100 とすると FrozenInstanceError になる。値が変わらないことが保証されるので、辞書のキーやセットの要素に使える（hashable になる）。設定値や定数オブジェクトに使う。'
      },
      {
        q: '__add__ を定義すると何ができるようになるか？',
        answer: '+ 演算子が使えるようになる。Point(1,2) + Point(3,4) → Point(4,6)。Pythonの演算子オーバーロード。他にも __sub__(-), __mul__(*), __lt__(<) など多数。自然な数学的表記でオブジェクトを操作できる。'
      },
      {
        q: 'asdict() は何を返すか？なぜ to_dict メソッドを用意するのか？',
        answer: 'dataclass のインスタンスを再帰的に辞書に変換する。ネストした dataclass（Task 内の list も）全て辞書化される。JSON に変換する前段階として使う。to_dict メソッドを用意することで、将来フィルタリングや変換ロジックを追加しやすくなる。'
      }
    ]
  },
];

// Export for use in index.html
if (typeof window !== 'undefined') {
  window.exerciseData = exercises;
}
