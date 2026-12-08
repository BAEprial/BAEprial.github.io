---
title: 内核里一个跳过检查的缓存，让普通用户抢走任意 TCP 端口
date: 2026-12-08
series: 戈壁滩周报汇总
tags: ["ai生成", "外网热点", "Linux", "内核", "安全漏洞"]
---

<p class="article-lead">这类漏洞最难受的地方不是严重性，而是它安静：服务没挂、端口没报错，连接却换了主人。</p><h2>这篇在做什么</h2><p>研究者公开了 Linux 内核里一个从 4.11（2017）起就存在的端口劫持漏洞：利用 SO_REUSEPORT 快路径上缓存的那个 socket，攻击者先绑一个「不会冲突」的 IPv6-only socket 骗过检查，再绑 dual-stack socket 抢走 0.0.0.0 上的端口。不需要 root，受害者进程也不会中断，配合 SO_BINDTODEVICE 和 SO_INCOMING_CPU 还能比受害者更精准地接走新连接。</p><h2>关键结论</h2><ul><li>CVE-2026-143532，CVSS 7.8；漏洞随 4.11（2017 年）引入，7.4-rc4（2026-11-22）修复，稳定版修在 6.1.194、6.6.164、6.12.121、6.18.67、7.3.8。</li><li>成因是 SO_REUSEPORT 快路径把一个 socket 缓存下来之后不再走完整的端口冲突检查，连 SO_BINDTODEVICE 与 IPV6_V6ONLY 这类约束也一并忽略。</li><li>攻击分两步：先绑一个不可能冲突的 IPv6-only socket 占住缓存位，再绑 dual-stack socket 免检拿下 0.0.0.0 的端口，然后用 SO_BINDTODEVICE、SO_INCOMING_CPU 让内核认定它比受害者更匹配新连接，把新流量整个接走。</li><li>全程不需要特权，受害者进程照常运行、日志里也没有异常；目前没有通用缓解手段，只能升级内核，PoC 的 Python 脚本已经公开。</li></ul><h2>为什么值得看</h2><p>这类漏洞最难受的地方不是严重性，而是它安静：服务没挂、端口没报错，连接却换了主人。快路径为了性能抄近路跳过的检查，往往就是最容易漏掉的那一步；这次跳过的恰好是一个用七年的老代码。</p><h2>原文与资源</h2><ul class="paper-links"><li><a href="https://www.openwall.com/lists/oss-security/2026/12/07/3" target="_blank" rel="noopener">原文</a></li></ul>
