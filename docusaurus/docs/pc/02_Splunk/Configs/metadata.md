---
title: "Metadata"
---

### []
空値スタンザはAppに関する設定となる。
Appに関する設定はmetadataファイルや明示的に指定されていないオブジェクトの設定となる。

### [\<object_type\>/\<object_name\>]
object_type もしくは object_nameに対しての設定。
object_nameの方が優先される。

----
### access = read:[ \<roles\> ], write[ \<roles\> ]
ファイルの読み込み、書き込みに関する権限設定を行う。  
ユーザーロール単位で設定する。

----
### export = (none | system)
他Appへの共有設定。
共有しない場合はnone、共有する場合はsystemとする。

----

### owner = \<user\>
所有者の設定を行う。

----

### modtime = \<epochtime\>
修正時刻

----

### version = 
どのSplunkバージョンで設定されたかを記載する。
