---
title: "Squid"
---

## squid.conf
 [公式リファレンスへのリンク](http://www.squid-cache.org/Doc/config/)

#### logformat
アクセスログのフォーマットを定義する。

#### access_log
アクセスログに用いるフォーマットを指定する。  
フォーマットは[logformat](/docs/pc/squid/#logformat)で定義する。

#### http_port
Squidで用いるポートを指定する。  
主にSquidをフォワードプロキシとして用いる場合に用いる。

* __Modes__


    * __ssl-bump__  
    HTTPS通信を復号化し、再度暗号化して通信を行う。  
    いわゆる Man-In-The-Middle プロキシ。

    * __accel__  
    リバースプロキシモードとして用いる。


#### https_port
Squidで用いるポートを指定する。  
主にSquidをリバースプロキシとして用い、SSLアクセラレータとして使用する場合に用いる。

#### ssl_bump

* __step SSLBump1__
    * __client-first__  
    最初にクライアントと接続を確立する。

    * __server-first__  
    最初にサーバと接続を確立する。

#### acl
Access Control List  
ネットワークやポート等を用いてアクセス制限を行う。



