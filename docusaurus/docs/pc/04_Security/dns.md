---
title: "dns"
draft: true
---


| type | 説明 | 
| --- | --- | 
| [NS](#ns) | ゾーンに対する権威（オーソリティ）を持つ権威サーバー（権威DNSサーバー）のドメイン名を指定するレコード。 | 
| [SOA](#soa) | ゾーンの管理情報を記述するレコード。 | 
| [A](#a) | ドメイン名に対するIPv4アドレスを指定するレコード。 | 
| [AAAA](#aaaa) | ドメイン名に対するIPv6アドレスを指定するレコード。 | 
| [ANY](#any) | --- | 
| [CAA](#caa) | --- | 
| [CNAME](#cname) | ドメイン名に対する正式名を表すドメイン名を指定するレコード。 | 
| [DNSKEY](#dnskey) | DNSSECで用いる署名鍵の公開鍵に関する情報を記述するレコード。 | 
| [DS](#ds) | ゾーンに登録され、委任先がDNSSEC署名されていることを示し、委任先の署名鍵の情報を記述するレコード。 | 
| [DKIM](#dkim) | --- | 
| [DMARC](#dmarc) | --- | 
| [MX](#mx) | メール配送における優先度を指定するプリファレンス（preference）と配送先ホストのドメイン名を指定するレコード。 | 
| [PTR](#ptr) | IPアドレスに対するドメイン名を指定（逆引きDNSで使用）するレコード。 | 
| [SRV](#srv) | --- | 
| [TLSA](#tlsa) | --- | 
| [TSIG](#tsig) | --- | 
| [TXT](#txt) | そのドメイン名で1文字以上の文字列を保持するレコード。 | 
| [RRSIG](#rrsig) | ドメイン名の各リソースレコードに対するDNSSEC署名を記述するレコード。 | 
| --- | --- | 
| --- | --- | 


## NS
ゾーンに対する権威（オーソリティ）を持つ権威サーバー（権威DNSサーバー）のドメイン名を指定するレコード。  
https://jprs.jp/glossary/index.php?ID=0146  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-ns-record/

## SOA
ゾーンの管理情報を記述するレコード。  
https://jprs.jp/glossary/index.php?ID=0194  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-soa-record/

## Aレコード
ドメイン名に対するIPv4アドレスを指定するレコード。  
同じドメインに対して複数のIPv4アドレスを設定すると，権威サーバはラウンドロビン方式で順番にIPv4アドレスを応答するため，負荷分散を実現することが可能。  
主にWebサイトに用いられる。  
https://jprs.jp/glossary/index.php?ID=0161  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-a-record/


## AAAA
ドメイン名に対するIPv6アドレスを指定するレコード。  
同じドメインに対して複数のIPv6アドレスを設定すると，権威サーバはラウンドロビン方式で順番にIPv6アドレスを応答するため，負荷分散を実現することが可能。  

https://jprs.jp/glossary/index.php?ID=0162  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-aaaa-record/

## ANY

## CAA

## CNAME
ドメイン名に対する正式名を表すドメイン名を指定するレコード。  
正式名称はCanonical name。  
https://jprs.jp/glossary/index.php?ID=0212  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-cname-record/

## DNSKEY
DNSSECで用いる署名鍵の公開鍵に関する情報を記述  
https://jprs.jp/glossary/index.php?ID=0214  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dnskey-ds-records/

## DS
ゾーンに登録され、委任先がDNSSEC署名されていることを示し、委任先の署名鍵の情報を記述  
https://jprs.jp/glossary/index.php?ID=0213

## DKIM
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-dkim-record/

## DMARC
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-dmarc-record/

## MXレコード
メール配送における優先度を指定するプリファレンス（preference）と配送先ホストのドメイン名を指定  
https://jprs.jp/glossary/index.php?ID=0163  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-mx-record/


## PTR
IPアドレスに対するドメイン名を指定（逆引きDNSで使用）  
https://jprs.jp/glossary/index.php?ID=0210  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-ptr-record/



## SRV

https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-srv-record/

## TLSA
## TSIG

## TXTレコード
そのドメイン名で1文字以上の文字列を保持  
https://jprs.jp/glossary/index.php?ID=0223  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-txt-record/  
https://www.cloudflare.com/ja-jp/learning/dns/dns-records/dns-spf-record/

## RRSIG
ドメイン名の各リソースレコードに対するDNSSEC署名を記述  
https://jprs.jp/glossary/index.php?ID=0224


参考リンク  
https://jprs.jp/glossary/index.php?ID=0165  
https://academ-aid.com/qualif/ipa/dns-record  
https://maildata.jp/blog/blog-2023-02-01.html  


セキュリティ小ネタ  
企業などが利用する正規のドメインであれば、AレコードとMXレコードが利用されている場合が多い。  
そのため、AのみやMXのみ登録されているドメインの場合、攻撃目的で作成されたドメインである可能性がある。

