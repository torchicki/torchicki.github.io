---
title: "WindowsEventCode"
---

# Windows Event Code 一覧  

WindowsEventCodeの一覧確認によく用いるサイト  
- [MS公式 Events to monitor 英語版](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor)  
- [MS公式 Events to monitor 日本語版](https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor)  
- [Ultimate IT Security](https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/)  

## EventCodeチートシート

|EventCode | 意味 | 備考 |
| --- | --- | --- |
| [106](#106) | JOB_REGISTERED | --- |　
| [141](#141) | TASK_DELETED | --- |
| [200](#200) | ACTION_START | --- |
| [201](#201) | ACTION_SUCCESS | --- |
| --- | --- | --- |
| [1102](#1102) | The audit log was cleared. | --- |
| --- | --- | --- |
| --- | --- | --- |
| [4103](#4103)  | |
| [4104](#4104)  | |
| [4624](#4624) | An account was successfully logged on. | ログオン成功イベントを記録する。 |
| [4625](#4625) | An account failed to log on | ログオン失敗イベントを記録する。 |
| [4627](#4627) | Group membership information. | --- |
| [4634](#4634) | An account was logged off. | ログオフイベントを記録する。 |
| [4648](#4648) | A logon was attempted using explicit credentials. | --- |
| [4662](#4662) | An operation was performed on an object. | --- |
| [4663](#4663) | An attempt was made to access an object. | --- |
| [4670](#4670) | Permissions on an object were changed. | --- |
| [4672](#4672) | Special privileges assigned to new logon. | 特権アカウントを記録する。   4624と合わせることでわかる |
| [4688](#4688) | A new process has been created. | --- |
| [4689](#4689) | A process has exited. | --- |
| [4691](#4691) | Indirect access to an object was requested. | --- |
| [4698](#4698) | A scheduled task was created. | --- |
| [4719](#4719) | System audit policy was changed. | --- |
| [4720](#4720) | A user account was created. | --- |
| [4722](#4722) | A user account was enabled. | --- |
| [4723](#4723) | An attempt was made to change an account's password. | パスワードの変更 |
| [4724](#4724) | An attempt was made to reset an account's password. | パスワードのリセット |
| [4725](#4725) | A user account was disabled. | --- |
| [4726](#4726) | A user account was deleted. | --- |
| [4728](#4728) | A member was added to a security-enabled global group. | --- |
| [4729](#4729) | A member was removed from a security-enabled global group | --- |
| [4732](#4732) | A member was added to a security-enabled local group. | --- |
| [4733](#4733) | A member was removed from a security-enabled local group. | --- |
| [4741](#4741) | A computer account was changed. | コンピュータアカウントの作成。 |
| [4756](#4756) | A member was added to a security-enabled universal group. | --- |
| [4757](#4757) | A member was removed from a security-enabled universal group. | --- |
| [4768](#4768) | A Kerberos authentication ticket (TGT) was requested. | --- |
| [4769](#4769) | A Kerberos service ticket was requested. | --- |
| [4771](#4771) | Kerberos pre-authentication failed. | --- |
| [4776](#4776) | The computer attempted to validate the credentials for an account. | --- |
| [5156](#5156) | The Windows Filtering Platform has permitted a connection. | --- |
| [5158](#5158) |  | --- |
| [5379](#5379) | Credential Manager credentials were read. | --- |
| --- | --- | --- |
| [11707](#11707) |  | --- |
| [11724](#11724) |  | --- |
| --- | --- | --- |
| --- | --- | --- |
| --- | --- | --- |

## EventCode詳細

### 106
TaskSchedulerへのタスクの登録を記録する。

https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc774938(v=ws.10)?redirectedfrom=MSDN

### 141
TaskSchedulerからタスクが削除されたことを記録する。


https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc775060(v=ws.10)

### 200
スケジュールタスクが実行された際に記録される。

https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc775088(v=ws.10)?redirectedfrom=MSDN

  

### 201
スケジュールタスクが実行完了した際に記録される。

### 1102
https://learn.microsoft.com/ja-jp/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-1102

### 4624
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624


| Logon Type | Logon Title | 説明 | 例  |
| ---- | ---- | ---- | ---- |  
| 0	| System | Used only by the System account, for example at system startup. | ---- |  
| 2 | Interactive | コンピューターのコンソール(入出力装置)を使用したログオン。 |  **コンソールログオン** <br/>ユーザが直接コンピュータのコンソールにログオンしたとき<br/><br/>**RUNASコマンド**<br/> ユーザが異なる資格情報でプログラムを実行するとき<br/><br/>**ネットワークKVMアクセス**<br/> ユーザがキーボード、ビデオ、マウス（KVM）スイッチを使用してコンピュータにリモートアクセスするとき　|
| 3 | Network |  ネットワーク経由での共有フォルダやプリンタへのアクセス。<br/> (※多くの場合、IISへのログオンはネットワークログオンとして記録される)  | **NET USEコマンド**<br/> ユーザが共有リソースへのネットワーク接続を確立するとき<br/><br/>**リモートプロシージャコール（RPC）**<br/> ユーザがリモートサーバーに対してRPC呼び出しを行うとき<br/><br/> **リモートレジストリアクセス**<br/>ユーザがリモートコンピュータのレジストリにアクセスするとき |  
| 4 | Batch |  タスクスケジューラーの実施により発生したログオン。 <br/> (※タスクスケジューラーサービスによりタスクスケジューラーが開始されたときに記録される) | **スケジュールされたタスク** <br/>Windowsタスクスケジューラでスケジュールされたタスクが実行されるとき<br/><br/>**バッチスクリプト** <br/>バッチスクリプトが実行されるとき |
| 5 | Service |   サービス開始に伴うサービス起動アカウントによるログオン。 | **Windowsサービス** <br/>特定のアカウントの下でWindowsサービスが開始または実行されるとき<br/><br/>**バックグラウンドサービス**<br/> 認証が必要となるバックグラウンドサービスが初期化されるとき |
| 7 | Unlock |   ワークステーションのロックを解除。 | **ロックされたワークステーションを解除** <br/>ユーザが不活動や手動でロックされたコンピュータのロックを解除するとき |
| 8 | NetworkCleartext |   ネットワーク経由でクリアテキストの資格情報を使用したログオン。 | **IISベーシック認証**<br/>ユーザーがIISウェブサーバーにベーシック認証を使用して認証する場合<br/><br/>**Windows PowerShell with CredSSP**<br/>ユーザーが認証のためにWindows PowerShellにCredSSP（Credential Security Support Provider）を使用する場合 |
| 9 | NewCredentials |   RunAsコマンドに、オプションとして「/netonly」を指定したプログラムの開始 | **/NETWORKオプション付きのRUNASコマンド**<br/>ユーザーがプログラムを異なる資格情報で実行し、/NETWORKオプションを指定する場合 |
| 10 | RemoteInteractive |  RDP接続を使用したログオン。 | **リモートデスクトップ接続**<br/>ユーザーがコンピューターにリモートデスクトップセッションを確立する場合<br/><br/>**リモート管理**<br/>ユーザーがサーバーまたはワークステーションを遠隔で管理する場合 |
| 11 | CachedInteractive |  キャッシュされている認証情報を元に実施したログオン。<br/> (※ドメインコントローラーが利用できないときなどに使用される) |  **ローカルキャッシュされた資格情報を使用してのユーザーログイン**<br/>ユーザーが以前ローカルにキャッシュされた資格情報を使用してコンピュータにログオンする場合 |
| 12 | CachedRemoteInteractive | |  ^^ | **キャッシュ済み資格情報を使用してターミナルサービスにアクセスするユーザー**<br/>ユーザーが以前ローカルにキャッシュされた資格情報を使用してリモートのターミナルサービスセッションにログオンする場合 | 
| 13 | CachedUnlock | Workstation logon. |  ^^ | **ターミナルサービスセッションのロック解除**<br/>ユーザーが以前ローカルにキャッシュされた資格情報を使用してロックされたターミナルサービスセッションのロックを解除する場合 |

参考リンク
https://blogs.manageengine.jp/needs_of_auditing_4624/
https://www.windows-active-directory.com/ja/%E3%82%A2%E3%82%AB%E3%82%A6%E3%83%B3%E3%83%88%E3%83%AD%E3%83%83%E3%82%AF%E3%82%A2%E3%82%A6%E3%83%88%E3%82%A4%E3%83%99%E3%83%B3%E3%83%88id%EF%BC%9A%E3%82%A2%E3%82%AB%E3%82%A6%E3%83%B3%E3%83%88%E3%83%AD.html


### 4625
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625

Logon Typeに関しては4624イベントを参照。
<!--
| Logon Type | Logon Title | Description |  
| ---- | ---- | ---- |  
| 2	| Interactive | A user logged on to this computer. |  
| 3 | Network | A user or computer logged on to this computer from the network. |  
| 4 | Batch | Batch logon type is used by batch servers, where processes may be executing on behalf of a user without their direct intervention. |  
| 5 | Service | A service was started by the Service Control Manager. |  
| 7 | Unlock | This workstation was unlocked. |  
| 8 | NetworkCleartext | A user logged on to this computer from the network. The user's password was passed to the authentication package in its unhashed form. The built-in authentication packages all hash credentials before sending them across the network. The credentials do not traverse the network in plaintext (also called cleartext). |  
| 9 | NewCredentials | A caller cloned its current token and specified new credentials for outbound connections. The new logon session has the same local identity, but uses different credentials for other network connections. |  
| 10 | RemoteInteractive | A user logged on to this computer remotely using Terminal Services or Remote Desktop. |  
| 11 | CachedInteractive | A user logged on to this computer with network credentials that were stored locally on the computer. The domain controller was not contacted to verify the credentials. |  
-->

| Status | description | メモ |
| --- | --- | --- |
| 0XC000005E | "There are currently no logon servers available to service the logon request."This issue is typically not a security issue, but it can be an infrastructure or availability issue. | --- |
| 0xC0000064 | "User logon with misspelled or bad user account". Especially if you get several of these events in a row, it can be a sign of a user enumeration attack. | ユーザー名が間違っているか存在しない |
| 0xC000006A | "User logon with misspelled or bad password" for critical accounts or service accounts. Especially watch for a number of such events in a row. | ユーザーのパスワードが間違っている |
| 0XC000006D | "This is either due to a bad username or authentication information" for critical accounts or service accounts. Especially watch for a number of such events in a row. | ユーザー名か認証情報が間違っている |
| 0xC000006F | "User logon outside authorized hours". | ユーザーが許可されていない時間にログオンを実施 |
| 0xC0000070 | "User logon from unauthorized workstation". | ユーザーが許可されていないワークステーションからログオンを実施 |
| 0xC0000072 | "User logon to account disabled by administrator". | ユーザーが無効化されている |
| 0XC000015B | "The user has not been granted the requested logon type (aka logon right) at this machine". | ユーザーが許可されていないログオンタイプを要求 |
| 0XC0000192 | "An attempt was made to logon, but the Netlogon service was not started". This issue is typically not a security issue but it can be an infrastructure or availability issue. | --- |
| 0xC0000193 | "User logon with expired account". | ユーザーのアカウント有効期限が切れている |
| 0XC0000413 | "Logon Failure: The machine you are logging onto is protected by an authentication firewall. The specified account is not allowed to authenticate to the machine". | --- |

参考リンク
https://blogs.manageengine.jp/needs_of_auditing_4625/

### 4627
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4627
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4627

### 4634
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4634

### 4648
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4648
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventID=4648


### 4662
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4662


### 4663

https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4663  
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4663

### 4670
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4670  
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4670

### 4672
LogonIdを利用することで　4624等のイベントと紐づけることができる。

参考リンク
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4672
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4672


### 4688
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4688

### 4689
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4689

### 4691
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4691

### 4698
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4698  
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4698

### 4719
https://learn.microsoft.com/ja-jp/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4719


### 4720
ユーザの作成を記録する。    
作成元ユーザを確認することで、運用以外の動作かを確認する。  

https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4720


### 4722
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4722  
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4722


### 4723
パスワード変更試行を記録する。
実行者はアカウントの所有者自身。  
新しいパスワードがパスワードポリシーを満たしていない場合等は失敗として記録される。  
変更の際にユーザがパスワードを間違えた場合、このイベントは記録されず [4771](#4771)や[4776](#4776)が記録される。

https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4723
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4723

### 4724
パスワードのリセットを記録する。  
実行者は管理者等のパスワードリセットの対象アカウントとは別のアカウントとなる。 
新しいパスワードがパスワードポリシーを満たしていない場合等は失敗として記録される。  


https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4724
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4724

### 4725
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4725  
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4725

### 4726
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4726  
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4726

### 4728
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventID=4728


### 4729
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4729


### 4741



https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4741  

https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=4741

https://www.manageengine.com/products/active-directory-audit/account-management-events/event-id-4741.html

### 4768
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4768


### 4769
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4769


### 4771
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4771


### 4776  
https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4776


### 5379
https://www.ultimatewindowssecurity.com/securitylog/encyclopedia/event.aspx?eventid=5379

参考リンク
* https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor


EventCode間で共有するパラメータ

LogonGUID
