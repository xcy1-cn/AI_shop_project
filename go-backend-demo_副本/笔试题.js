姓名：向宬屹    毕业学校：本科：兰州理工大学技术工程学院 / 硕士研究生：兰州理工大学
毕业时间：2019 / 2022   专业： 食品科学与工程 / 生物工程 

1
1.1 java的基本数据类型
整数：byte short int long 
小数：float double 
字符串：char 
布尔：boolean
1.2 类的作用域
public：任何地方都可以访问
protected：同包可访问+不同包子类可访问
默认（不写）：只在同一个包里可见
private：只能在当前类里使用
1.3 循环里break/continue/return的区别
break：结束当前循环，通常在while/switch中使用
continue：跳过当前循环
return：结束当前循环，并执行同行代码，通常在if/for使用
1.4 B/S结构的三层架构
表现层：1.接收请求；2.参数校验；3.调用业务层；4.返回结果
业务层：1.处理业务逻辑；2.组合多个数据操作；3.控制流程
数据层：1.操作数据库；2.执行sql；3.返回数据
1.5 面向对象开发
object对象：包含属性和方法，也是数据和行为
面向对象开发将数据和操作数据的方法封装在对象中，通过对象之间的交互来实现功能。它有三个核心特性：封装、继承和多态。
封装使得只有必要的接口会暴露给外部使用；子类可以继承父类的属性和方法，从而减少代码量，也更易维护；多态：子类继承的同一个方法，可以在子类重新改写
ex：在系统里，我会把用户/订单/购物车模版等抽象为对象，然后每个对象都有自己的构造函数，构造函数包含了这个原始对象的属性和方法，我可以通过初始化不同的属性和方法实现不同对象的数据和行为。
class Order {
    private int userId;
    private double amount;

    public Order(int userId, double amount) {
        this.userId = userId;
        this.amount = amount;
    }

    public int getUserId() {
        return userId;
    }

    public double getAmount() {
        return amount;
    }
}

public class Main {
    public static void main(String[] args) {
        
        // 模拟请求
        Scanner scanner = new Scanner(System.in);

        System.out.print("请输入userId：");
        int userId = scanner.nextInt();
        System.out.print("请输入amount：");
        double amount = scanner.nextDouble();

        // 创建对象（面向对象核心）
        Order order = new Order(userId, amount);
    }
}
我通过 Scanner 获取用户输入，然后使用构造函数创建一个 Order 对象，将 userId 和 amount 封装在对象中，并通过 getter 方法访问数据，让数据和行为绑定在一起。

1.6 学习过的开源框架
我主要学习的开源框架还是以前端为主，分别是Vue2/Vue3/React，http封装的请求工具axois；后端：Gin/Express.js
Vue：主要是用于快速开发中小型前端页面，利用响应式系统和组件话开发提高效率
React：主要用于中大型前端项目，利用组件化开发和开发者手动控制渲染来优化前端项目性能。
axios：封装了XMLHTTPRequest进行前后端数据交互
Gin：用于快速搭建go语言的Restful API规范的后端服务器接口，以及利用其context上下文保存后端需要处理的相关数据
Express.js：用于node.js中构建中间层 API 或简单后端服务。

2
2.1 实现 1 3 5 7 4 6 2 9 8排序
首先这个题目主要考察乱序情况下的非重复数字排序；
思路：1.不考虑空间复杂度，即不考虑额外内存使用情况下，可以先创建一个栈，每次取出遍历这个数组里最大的数，存放在栈里，源数据数组length为0时，将栈内元素，依次返回。
import java.util.*;

public class Main {
    public static void main(String[] args) {
        int[] nums = {1, 3, 5, 7, 4, 6, 2, 9, 8};

        List<Integer> result = new ArrayList<>();

        while (nums.length > 0) {
            int maxIndex = 0;

            // 找最大值
            for (int i = 1; i < nums.length; i++) {
                if (nums[i] > nums[maxIndex]) {
                    maxIndex = i;
                }
            }

            // 放入结果
            result.add(nums[maxIndex]);

            // 删除该元素（重新构造数组）
            int[] newArr = new int[nums.length - 1];
            int k = 0;

            for (int i = 0; i < nums.length; i++) {
                if (i != maxIndex) {
                    newArr[k++] = nums[i];
                }
            }

            nums = newArr;
        }

        Collections.reverse(result);
        System.out.println(result);
    }
}
2.考虑空间复杂度，首先单指针法，第一个指针指向索引为0的数字以及一个记录当前指针索引的变量，遍历对比数组里的所有数。当遇到索引对应的数字小于当前指针的数字时，记录这个数字，然后和当前索引数字进行交换。接着继续循环遍历，知道指针指向null为止。
public class Main {
    public static void main(String[] args) {
        int[] nums = {1, 3, 5, 7, 4, 6, 2, 9, 8};

        for (int i = 0; i < nums.length - 1; i++) {
            int minIndex = i;

            for (int j = i + 1; j < nums.length; j++) {
                if (nums[j] < nums[minIndex]) {
                    minIndex = j;
                }
            }

            // 交换
            int temp = nums[i];
            nums[i] = nums[minIndex];
            nums[minIndex] = temp;
        }

        // 输出
        for (int n : nums) {
            System.out.print(n + " ");
        }
    }
}
3.考虑时间复杂度的情况，选择一个基准值，然后将数组分为左右两个部分，左边小于基准，右边大于基准，递归处理子数组，实现排序。
public class Main {

    public static void main(String[] args) {
        int[] nums = {1, 3, 5, 7, 4, 6, 2, 9, 8};

        quickSort(nums, 0, nums.length - 1);

        for (int n : nums) {
            System.out.print(n + " ");
        }
    }

    public static void quickSort(int[] nums, int left, int right) {
        if (left >= right) return;

        int pivot = nums[left];
        int i = left;
        int j = right;

        while (i < j) {

            while (i < j && nums[j] >= pivot) j--;
            while (i < j && nums[i] <= pivot) i++;

            if (i < j) {
                int temp = nums[i];
                nums[i] = nums[j];
                nums[j] = temp;
            }
        }

        nums[left] = nums[i];
        nums[i] = pivot;

        quickSort(nums, left, i - 1);
        quickSort(nums, i + 1, right);
    }
}

2.2 1 1 2 3 5 8 13 21 34 ，求第30位数
这个题目的核心是斐波那契函数，前两项的数值相加等于后一项的数值。
public class Main {
    public static void main(String[] args) {
        int n = 30;
        System.out.println(fib(30));
    }
}

public static int fib(int n) {
    if (n == 1 || n == 2) {
        return 1;
    }
    return fib(n - 1) + fib(n - 2);
}

2.3 我学过的算法有哪些，解决的问题是什么
我目前学过的算法主要集中在解决前端项目上，后端的算法我还未正式踏入，后端目前我只了解数据结构，以及如何判断一个算法的空间复杂度和时间复杂度。前端的算法我主要了解的是如何快速的进行查找，比如：冒泡排序，快速排序，选择排序，插入排序，桶排序，队排序，归并排序。后端的话，了解数据结构的知识，但是没有实际写过。

3
3.1 sql语句
A. select * from EPQIPMENTS where status = '在用' or status = '检修';
   select * from EPQIPMENTS where status in ('在用', '检修');
B. select * from EPQIPMENTS where nextDate <= DATE_ADD(CURDATE(), INTERVAL 3 MONTH);
C. select DEPT, count(*) as device_count from EPQIPMENTS group by DEPT;
D. select * from EPQIPMENTS order by EQID asc/desc;

3.2 获取数据库时间
这个题我还不知道，所以我查看了一下资料写出来的。我用的mysql查看数据库的创建时间一般是通过查看文件时间确定，如果是查看当前系统时间我使用的是 select now(),查看实时变化我使用的是 select sysDate();
Oracle 用 SELECT SYSDATE FROM DUAL;
SQL Server 用 SELECT GETDATE();

3.3 常用索引
CREATE TABLE users (
    id INT,
    username VARCHAR(50),
    email VARCHAR(100),
    age INT
);
1.primary key: 每个表唯一，不为空       alter table users add primary key (id);
2.unique：唯一，但是可以为空        create unique index idx_email on users(email);
3.index：基本索引       create index idx_username on users(username);
4.联合索引：多个字段一起建立索引        create index idx_name_age on users(username, age)


function deepClone(value, hash = new WeakMap()) {
    if(value === null || typeof value !== 'object') return value

    if(hash.has(value)) return hash.get(value)
    
    const result = Array.isArray(value) ? [] : Object.create(Object.getPrototypeOf(value))
    
    hash.set(value, result)

    Reflect.ownKeys(value).forEach((key) => {
        result[key] = deepClone(value[key], hash)
    })

    return result;
}

function debounce(fn, delay = 300, immediate = false) {
    let timer = null

    return function (...args) {
        const context = this
        if(timer) clearTimeout(timer)
        if(immediate) {
            const shouldCallNow = !timer
            timer = setTimeout(() => {
                timer = null
            }, delay)
            if(shouldCallNow) {
                fn.apply(context, args)
            }
        }  else {
            timer = setTimeout(() => {
                fn.apply(context, args)
                timer = null
            }, delay)
        }  
    }
}

function throttle(fn, delay = 300) {
    let timer = null;
    return function (...args) {
        if(timer) return 
        timer = setTimeout(() => {
            fn.apply(this, args)
        }, delay)
    }
}

Function.prototype.myCall = function (context, ...args) {
    context = context == null ? globalThis : Object(context)
    const fnKey = Symbol("fn")
    context[fnKey] = this
    const result = context[fnKey](...args)
    delete context[fnKey]
    return result;
}

function myNew (constructor, ...args) {
    if(typeof constructor !== 'function') {
        throw new TypeError('not a function')
    }

    const obj = Object.create(constructor.prototype)
    const result = constructor.apply(obj, args)
    const isObject = result !== null && (typeof result === 'object' || typeof result === 'function')

    return isObject ? result : obj
}

function flat(arr, depth = Infinity) {
    if(depth === 0) return arr.slice()
    
    return arr.reduce((prev, current) => {
        if(Array.isArray(current)) {
            return prev.concat(flat(current, depth -1))
        }
        return prev.concat(current)
    }, [])    
}

function bubbleSort(arr){
    for(let i = 0; i < arr.length -1; i++) {
        for(let j = 0; j < arr.length -1 -i; i++) {
            if(arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]
            }
        }
    }
    return arr
}

function selectSort(arr) {
    for(let i = 0; i < arr.length; i ++) {
        let minIndex = 1;
        for(let j = i + 1; j < arr.length; j++) {
            if(arr[j] < arr[minIndex]) {
                minIndex = j
            }
        }

        if (i !== minIndex) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]]
        }
    }
    return arr
}

