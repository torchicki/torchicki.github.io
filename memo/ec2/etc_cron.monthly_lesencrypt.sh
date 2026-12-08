#!/bin/sh

certbot renew > /dev/null
wait
systemctl restart nginx