---
title: "Collections"
---

### enforceTypes = true|false  
* Indicates whether to enforce data types when inserting data into the  
  collection.
* When set to true, invalid insert operations fail.
* When set to false, invalid insert operations drop only the invalid field.
* Defaults to false.  

データ型の指定を行うか設定する。

----

### field.\<name\> = number|bool|string|time  
* Field type for a field called \<name\>.  
* If the data type is not provided, the data type is inferred from the provided JSON  
  data type.

データ型を指定する。  
フィールド名は[transforms.conf](/docs/pc/Splunk/Configs/#transformsconf)で定義する[fields_list](/docs/pc/Splunk/Configs/#fields_list--string)を参照する。

