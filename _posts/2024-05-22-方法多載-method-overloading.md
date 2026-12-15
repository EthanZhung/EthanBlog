---
title: "方法多載 ( Method Overloading )"
date: 2024-05-22 16:07:00 +0800
tags: ["自學成長"]
notion_id: 48167a3fa1a34495a7b7e3f80513ae0c
---

#### 方法多載（Method Overloading）是指在同一類型中創建名稱相同但參數數量或型別不同的多個成員。這個概念使方法更加靈活，能夠接受不同的參數組合，以適應更多的使用情境。例如`WriteLine`方法就是一個多載的例子：

```csharp
public static class Console {
    public void WriteLine();
    public void WriteLine(string value);
    public void WriteLine(bool value);
	  public void WriteLine(decimal value);
    ...
}
```
