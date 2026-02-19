const buttons = document.querySelectorAll(".task-btn, .final-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const taskName = btn.dataset.task;
    // sirf wahi task run hoga jis py click holga
    switch (taskName) {
      case "task1_1":
        task1_1();
        break;

      case "task1_2":
        task1_2();
        break;

      // case "task1_3":
      //   task1_3();
      //   break;
      //////////////////////////////////////////////
      case "task2_1":
        task2_1();
        break;

      case "task2_2":
        task2_2();
        break;

      // case "task2_3":
      //   task2_3();
      //   break;
      /////////////////////////////////////////////
      case "task3_1":
        task3_1();
        break;

      case "task3_2":
        task3_2();
        break;

      // case "task3_3":
      //   task3_3();
      //   break;
      /////////////////////////////////////////////
      case "task4_1":
        task4_1();
        break;

      case "task4_2":
        task4_2();
        break;
      ////////////////////////////////////////////
      case "final_challenge":
        final_challenge();
        break;

      default:
        console.log("Task not found");
    }
  });
});
// Section 1: Set & Map (Real Usage)
/////////////////////////////////////////////////////
// Task 1.1 – Set Behavior Investigation
/////////////////////////////////////////////////////
function task1_1() {
  console.clear();
  console.log(
    "==================== Task 1.1 – Set Behavior Investigation ====================",
  );

  const mySet = new Set();

  mySet.add(43);
  mySet.add("Moiz");
  mySet.add({ name: "Moiz", age: 23 });
  mySet.add([1, 2, 3]);

  // duplicate intentionally
  mySet.add(43);
  mySet.add("Moiz");

  console.log("Size of set:", mySet.size);
  console.log("Contents of set:", mySet);

  // modify object
  mySet.forEach((value) => {
    if (typeof value === "object" && !Array.isArray(value)) {
      value.age = 24; // changing age
    }
  });

  console.log("Modified set:", mySet);
}
/////////////////////////////////////////////////////
// Task 1.2 – Map vs Object Comparison
/////////////////////////////////////////////////////
function task1_2() {
  console.clear();
  console.log(
    "==================== Task 1.2 – Map vs Object Comparison ====================",
  );

  const obj = {
    name: "Ammad",
    age: 28,
    educuation: "Intermediate",
  };

  const myMap = new Map();

  // entries add kr rahy hain dono mei
  myMap.set("name", "Ammad");
  myMap.set("age", 28);
  myMap.set("education", "Intermediate");

  // values nikal kar dekh lety hain
  console.log("Object name =>>>", obj.name);
  console.log("Map name =>>>", myMap.get("name"));

  // non-string key test (yahan object key use kr rahy hain)
  const keyObj = { key: "objectKey" };
  myMap.set(keyObj, "ye non-string key hai map mei");

  console.log("Value for non-string key in Map =>>>", myMap.get(keyObj));

  // differences dekh lo runtime par
  console.log("Object keys =>>>", Object.keys(obj));
  console.log("Map keys =>>>", Array.from(myMap.keys()));
}
// Section 2: Default Parameters (Edge Cases)
/////////////////////////////////////////////////////
// Task 2.1 – Default Value Traps
/////////////////////////////////////////////////////
function task2_1() {
  console.clear();
  console.log(
    "==================== Task 2.1 – Default Value Traps ====================",
  );
  // default parameter test kr rahy hain
  function greet(name = "Ammad") {
    console.log(`Input =>>> ${name} | Final Result =>>> hello ${name}`);
  }

  greet(); // undefined by default, so default trigger hoga

  greet(undefined); // yahan bhi default lagega

  greet(null); // null ko JS value manta hai, default use nahi hoga

  greet("A.R"); // provided value use hogi
}
/////////////////////////////////////////////////////
// Task 2.2 – Defaults with Functions & Objects
/////////////////////////////////////////////////////
function task2_2() {
  console.clear();
  console.log(
    "==================== Task 2.2 – Defaults with Functions & Objects ====================",
  );
  // default function + default object test

  function processData(
    callBack = () => console.log("Default callback executed"),
    config = { setting: "dark", count: 0 },
  ) {
    callBack();

    console.log("Input config =>>>", config);

    // object modify kr rahy hain
    config.setting = "modified";
    config.count++;

    console.log("After modification =>>>", config);
  }

  // default params use ho rahy hain
  processData();

  // dobara default call (check side effect)
  processData();

  // custom callback + custom object
  processData(() => console.log("Custom callback executed"), {
    setting: "custom",
    count: 5,
  });
}
// Section 3: First-Class & Higher-Order Functions
/////////////////////////////////////////////////////
// Task 3.1 – Functions as Data
/////////////////////////////////////////////////////
function task3_1() {
  console.clear();
  console.log(
    "==================== Task 3.1 Function as Data ====================",
  );
  // function ko variable mei store kr diya
  const sayHello = function (name) {
    console.log(`Hello ${name}`);
  };

  // function ko argument ke tor par pass kr rahy hain
  function executeFunc(func, name) {
    console.log("Executing passed function =>>>");
    func(name);
  }

  executeFunc(sayHello, "Ammad");

  // function return krna dusri function se
  function createGreeter(greeting) {
    return function (name) {
      console.log(greeting + ", " + name);
    };
  }

  const greeter = createGreeter("Hi");
  greeter("A.R");
}
/////////////////////////////////////////////////////
// Task 3.2 – Build Your Own Higher-Order Function (Hard)
/////////////////////////////////////////////////////
function task3_2() {
  console.clear();
  console.log(
    "==================== Task 3.2 – Build your own higher-order functioons (Hard) ====================",
  );
  // higher order function jo control kare kab aur kitni baar run ho
  function repearFunc(func, times) {
    console.log("Function will run", times, "times");

    for (let i = 0; i < times; i++) {
      console.log("Run count =>>>", i + 1);
      func();
    }
  }

  // simple function
  function sayHi() {
    console.log("Hi Ammad");
  }

  // dusri function behavior change k liye
  function sayBye() {
    console.log("Bye A.R");
  }

  // 3 baar run karega
  repearFunc(sayHi, 3);

  // 2 baar run karega (different behavior)
  repearFunc(sayBye, 2);
}
// Section 4: Callback Functions (Execution Control)
/////////////////////////////////////////////////////
// Task 4.1 – Synchronous Callback Flow
/////////////////////////////////////////////////////
function task4_1() {
  console.clear();
  console.log(
    "==================== Task 4.1 – Synchronous Callback flow ====================",
  );
  // synchronous callback flow test

  function step1(callback) {
    console.log("Step 1: starting");
    callback();
    console.log("Step 1: ending");
  }

  function step2(callback) {
    console.log("Step 2: starting");
    callback();
    console.log("Step 2: ending");
  }

  function step3(callback) {
    console.log("Step 3: starting");
    callback();
    console.log("Step 3: ending");
  }

  // normal order
  step1(() => step2(() => step3(() => console.log("All Steps Completed"))));

  // rearranged order (flow change)
  step3(() =>
    step1(() => step2(() => console.log("Different Order Completed"))),
  );
}
/////////////////////////////////////////////////////
// Task 4.2 – Asynchronous Callback Observation
/////////////////////////////////////////////////////
function task4_2() {
  console.clear();
  console.log("==================== Task 4.2 – Asynchronous Callback Observation ====================");
  // async callback observation
  function asyncOpt(callback, delay) {
    console.log(
      "1) Function called at =>>> " + new Date().toLocaleTimeString(),
    );
    console.log("2) Async operation will start after " + delay + " ms");

    setTimeout(() => {
      console.log(
        "4) Async operation executed at =>>> " +
          new Date().toLocaleTimeString(),
      );
      callback();
    }, delay);
    console.log(
      "3) This line runs before async finishes at =>>> " +
        new Date().toLocaleTimeString(),
    );
  }
  // written order upar se neeche hai
  // lekin execution order different hoga
  asyncOpt(() => {
    console.log(
      "5) Callback executed at =>>> " + new Date().toLocaleTimeString(),
    );
  }, 2000);
}
// Final Project (Medium → Hard)
/////////////////////////////////////////////////////
// JavaScript Task Runner App
/////////////////////////////////////////////////////
function final_challenge() {
  console.clear();
  console.log("==================== Javascript task runner App ====================");
  // simple JS Task Runner App

  function createTaskRunner(
    config = { retry: 1, name: "DefaultRunner" }, // default config
  ) {
    const tasks = new Map(); // Map use kr rahy hain tasks store krne k liye

    function addTask(taskName, taskFunc) {
      tasks.set(taskName, taskFunc);
      console.log("Task added =>>>", taskName);
    }

    function runTask(taskName) {
      const task = tasks.get(taskName);

      if (!task) {
        console.log("Task not found =>>>", taskName);
        return;
      }

      console.log("Running task =>>>", taskName);

      for (let i = 0; i < config.retry; i++) {
        console.log("Attempt =>>>", i + 1);
        task(); // first-class function execute ho rahi hai
      }
    }

    function runAll() {
      console.log("Running all tasks under", config.name);

      tasks.forEach((taskFunc, name) => {
        console.log("----", name, "----");
        taskFunc();
      });
    }

    return {
      addTask,
      runTask,
      runAll,
    };
  }

  // create runner with default config
  const runner = createTaskRunner();

  // tasks as first-class functions
  runner.addTask("task1", () => {
    console.log("Task 1 executed at =>>>", new Date().toLocaleTimeString());
  });

  runner.addTask("task2", () => {
    console.log("Task 2 executed at =>>>", new Date().toLocaleTimeString());
  });

  // custom runner with retry 2
  const customRunner = createTaskRunner({ retry: 2, name: "CustomRunner" });

  customRunner.addTask("repeatTask", () => {
    console.log("Repeat task running at =>>>", new Date().toLocaleTimeString());
  });

  // execute
  runner.runAll();
  customRunner.runTask("repeatTask");

  // Execution Logs
  console.log("====== Execution Logs ======");

  console.log(`
1) Map insertion order preserve karta hai, runAll mei tasks wahi order mei chale jisme add huye.
2) Default config tab use hoti hai jab argument undefined ho, warna custom config override kar deta hai.
3) Function as value store hui aur direct execute hui without kisi extra wrapper.
`);
}
