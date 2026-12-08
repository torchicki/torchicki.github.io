---
title: "Windows_Misc"
---

# 特殊グループ

DWM-[数字]  
Window Manager

Desktop Windows Manager に関するシステムアカウント


* [参考リンク](https://learn.microsoft.com/ja-jp/windows-server/identity/ad-ds/manage/understand-special-identities-groups)

# Windows ユーザ操作関連

 net user コマンドを利用することで、ユーザの作成や削除、無効化などができる。

ビルトイン管理者アカウントの無効化

* net user administorator /active:no


 * (参考リンク)[https://windows.command-ref.com/cmd-net-user.html]
 https://learn.microsoft.com/ja-jp/windows-hardware/manufacture/desktop/enable-and-disable-the-built-in-administrator-account?view=windows-11&redirectedfrom=MSDN#disabling-the-built-in-administrator-account