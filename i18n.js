(function () {
  var STORAGE_KEY = "lesto_lang";
  var SUPPORTED = ["en", "zh-CN"];

  var TRANSLATIONS = {
    en: {
      "_title_home": "Lesto — Private Network Relay for Apple Devices",
      "_desc_home": "Self-hosted Apple Network Relay (HTTP/3 & HTTP/2 MASQUE) server in pure Rust paired with native Apple NERelayManager integration. Zero VPN slot conflict, zero background drain.",
      "_title_privacy": "Privacy Policy — Lesto",
      "_desc_privacy": "Privacy Policy for Lesto software products developed by Beijing Nightsnack Network Technology Co., Ltd.",

      "nav.overview": "Overview",
      "nav.architecture": "Architecture",
      "nav.compare": "Compare",
      "nav.quickstart": "Quick Start",
      "nav.privacy": "Privacy",
      "nav.github": "GitHub",

      "hero.eyebrow": "Apple Network Relay &middot; RFC 9298 MASQUE",
      "hero.title": "Private access, built right into Apple.",
      "hero.sub": "Lesto connects your iPhone, iPad, Mac, and Apple TV to your self-hosted infrastructure over HTTP/3 MASQUE&mdash;without occupying the VPN slot or running in the background.",
      "hero.ctaPrimary": "Deploy lestod",
      "hero.ctaSecondary": "View on GitHub &rsaquo;",
      "hero.topoStatus": "Direct on trusted Wi-Fi &middot; Relayed automatically away from home",
      "hero.node1Label": "Apple Devices",
      "hero.node1Title": "Network.framework",
      "hero.node1Meta": "iOS 17+, macOS 14+, tvOS 17+, visionOS 1+ &middot; NERelayManager &middot; Synthetic DNS",
      "hero.link1Top": "H3 QUIC / H2",
      "hero.link1Bottom": "mTLS &middot; :8443",
      "hero.node2Label": "Self-Hosted Edge",
      "hero.node2Title": "lestod (Pure Rust)",
      "hero.node2Meta": "Single static binary &middot; In-memory revocation &middot; Allowlist RBAC &amp; SSRF guard",
      "hero.link2Top": "Local DNS",
      "hero.link2Bottom": "LAN Direct",
      "hero.node3Label": "Private Infrastructure",
      "hero.node3Title": "Your Services",
      "hero.node3Meta": "NAS, Jellyfin, SSH, Git, internal dashboards &middot; Never exposed to public DNS",

      "keynote.kicker": "Native by Design",
      "keynote.title": "Zero VPN slot conflict.<br>Zero background drain.",
      "keynote.sub": "Unlike packet-tunnel clients that take over the single system VPN slot and stay resident in memory, Lesto configures Apple&rsquo;s native Network Relay stack and gets out of your way.",
      "keynote.stat1Title": "Background App Processes",
      "keynote.stat1Desc": "Once saved via <code>NERelayManager</code>, your connections are handled entirely inside Apple&rsquo;s OS network stack. Force-quit the app anytime; access keeps working seamlessly.",
      "keynote.stat2Title": "Single Edge Port (:8443)",
      "keynote.stat2Desc": "Serves HTTP/3 QUIC (<code>CONNECT</code> &amp; RFC 9298 <code>CONNECT-UDP</code>) and HTTP/2 fallback on one port. Client-side synthetic DNS eliminates external DoT or CoreDNS servers.",
      "keynote.stat3Title": "Live Device Revocation",
      "keynote.stat3Desc": "Per-device TLS 1.3 mTLS certificates with 0-RTT and session tickets disabled. Revoking a lost device updates the in-memory verifier immediately with zero server restarts.",

      "bento.kicker": "Engineered End to End",
      "bento.title": "Everything a private relay needs.<br>Nothing it doesn&rsquo;t.",
      "bento.sub": "Built from production lessons learned running HTTP/3 MASQUE on real routers, cellular IPv6 networks, and high-bitrate 4K media streams.",
      "bento.c1Title": "Unlocks what profiles can&rsquo;t.",
      "bento.c1Desc": "Apple&rsquo;s legacy <code>.mobileconfig</code> and iOS 27 declarative relay schemas do not expose <code>OnDemandRules</code> or synthetic DNS prefixes. Pairing <code>lestod</code> with the native Lesto client unlocks automatic local Wi-Fi bypass and zero-DNS private hostname routing.",
      "bento.c2Title": "Pure Rust.<br>Single static binary.",
      "bento.c2Desc": "Powered by <code>quinn</code>, <code>h3</code>, <code>hyper</code>, and <code>rustls</code> with zero C, BoringSSL, or Envoy dependencies. Deploys cleanly on OpenWrt routers, Raspberry Pi, NAS, and Linux servers.",
      "bento.c3Title": "Four layers of zero-trust defense.",
      "bento.c3Desc": "Mandatory TLS 1.3 client certificates signed by your built-in Device CA, instant serial revocation, constant-time bearer token header checks, and deny-by-default destination allowlists with upstream SSRF blocking.",
      "bento.c4Title": "Tuned for real-world routers &amp; 4K streaming.",
      "bento.c4Desc": "Tokio&rsquo;s nanosecond <code>CLOCK_MONOTONIC</code> timers avoid the 10ms QUIC pacing collapse seen on <code>CONFIG_HZ=100</code> router kernels. UDP GSO defaults to off for PPPoE MTU 1492 safety, paired with 4&nbsp;MiB stream / 16&nbsp;MiB connection windows and HTTP/2 keepalives for cellular NATs.",
      "bento.c4Pill1": "PPPoE MTU 1492 Safe",
      "bento.c4Pill2": "4 MiB / 16 MiB Windows",
      "bento.c4Pill3": "IPv4/IPv6 Fallback Dial",

      "compare.kicker": "Why Lesto",
      "compare.title": "Compare the architecture.",
      "compare.sub": "Designed specifically around Apple&rsquo;s modern Network Extension capabilities from iOS 17 through iOS 27.",
      "compare.th1": "Capability",
      "compare.th2": "Lesto (lestod + Native App)",
      "compare.th3": ".mobileconfig / DDM Profile",
      "compare.th4": "Packet-Tunnel VPN Client",
      "compare.r1c1": "Coexists with active VPN / Proxy",
      "compare.r1c2": "<span class=\"check\">&#10003; Yes</span> (does not use VPN slot)",
      "compare.r1c3": "<span class=\"check\">&#10003; Yes</span>",
      "compare.r1c4": "No (exclusive system VPN slot)",
      "compare.r2c1": "Background app process required",
      "compare.r2c2": "<span class=\"check\">&#10003; None</span> (OS-native stack)",
      "compare.r2c3": "<span class=\"check\">&#10003; None</span>",
      "compare.r2c4": "Always-on extension process",
      "compare.r3c1": "Auto-bypass on trusted Wi-Fi (<code>OnDemandRules</code>)",
      "compare.r3c2": "<span class=\"check\">&#10003; Native</span> (true LAN direct)",
      "compare.r3c3": "Not supported by Apple schema",
      "compare.r3c4": "<span class=\"check\">&#10003; Supported</span>",
      "compare.r4c1": "Private hostnames without public DNS or DoT server",
      "compare.r4c2": "<span class=\"check\">&#10003; Built-in</span> (client synthetic DNS)",
      "compare.r4c3": "Requires external DoT / wildcard DNS",
      "compare.r4c4": "<span class=\"check\">&#10003; Supported</span>",
      "compare.r5c1": "iOS 27 Forward Compatibility",
      "compare.r5c2": "<span class=\"check\">&#10003; Full</span> (<code>NERelayManager</code>)",
      "compare.r5c3": "<code>.mobileconfig</code> deprecated in iOS 27",
      "compare.r5c4": "<span class=\"check\">&#10003; Supported</span>",

      "qs.kicker": "Open-Core &amp; Self-Hosted",
      "qs.title": "Up and running in three commands.",
      "qs.sub": "The <code>lestod</code> MASQUE server and pairing protocol are open source under the Apache-2.0 license&mdash;free forever for self-hosting.",
      "qs.termTitle": "lestod &mdash; self-hosted quick start",
      "qs.copy": "Copy",
      "qs.copied": "Copied",
      "qs.c1": "# 1. Initialize Device CA, configuration, and allowlist",
      "qs.c2": "# 2. Issue a per-device mTLS identity &amp; pairing bundle",
      "qs.c3": "# 3. Launch dual-stack HTTP/3 + HTTP/2 MASQUE relay on :8443",
      "qs.platforms": "Native client coming soon for <strong>iOS 17+</strong>, <strong>iPadOS 17+</strong>, <strong>macOS 14+</strong>, <strong>tvOS 17+</strong>, and <strong>visionOS 1+</strong>.",

      "footer.desc": "Self-hosted Apple Network Relay (HTTP/3 &amp; HTTP/2 MASQUE) server and native Apple client for private infrastructure.",
      "footer.colProduct": "Product",
      "footer.colDev": "Developers",
      "footer.colLegal": "Legal",
      "footer.ghOrg": "GitHub Organization",
      "footer.license": "Apache-2.0 License",
      "footer.privacy": "Privacy Policy",
      "footer.contact": "Contact",
      "footer.copyright": "<strong>Copyright &copy; 2026 Beijing Nightsnack Network Technology Co., Ltd. (北京霄晔网络科技有限公司).</strong> All rights reserved.",
      "footer.trademark": "Apple, iPhone, iPad, Mac, Apple TV, iOS, macOS, tvOS, and visionOS are trademarks of Apple Inc., registered in the U.S. and other countries. Lesto is an independent software product and is not affiliated with, sponsored by, or endorsed by Apple Inc.",
      "footer.backHome": "Back to Lesto Home",

      "privacy.title": "Privacy Policy",
      "privacy.updated": "Effective Date: December 18, 2026 &middot; Beijing Nightsnack Network Technology Co., Ltd.",
      "privacy.intro": "Lesto is engineered around a strict self-hosted, zero-telemetry architecture. This Privacy Policy describes how <strong>Beijing Nightsnack Network Technology Co., Ltd. (北京霄晔网络科技有限公司)</strong> handles information in connection with the Lesto website (<code>uselesto.com</code>), the open-source <code>lestod</code> server software, and the Lesto client applications for Apple platforms.",
      "privacy.h1": "1. Self-Hosted Traffic Stays Exclusively With You",
      "privacy.p1": "When you use Lesto to connect your Apple devices to your self-hosted <code>lestod</code> gateway, all network traffic, DNS queries, client mTLS certificates, and authentication tokens flow directly between your own devices and your own server. Beijing Nightsnack Network Technology Co., Ltd. does not operate intermediary servers for self-hosted deployments and cannot observe, intercept, inspect, or log your network traffic.",
      "privacy.h2": "2. Zero Data Collection &amp; No Third-Party Sharing",
      "privacy.l1": "<strong>No Telemetry or Analytics:</strong> The Lesto website and applications do not embed advertising SDKs, cross-app trackers, or behavioral analytics cookies.",
      "privacy.l2": "<strong>Local Key Storage:</strong> Device identity certificates (PKCS#12) and relay tokens imported into the Lesto client are stored strictly inside Apple&rsquo;s on-device Keychain and system Network Extension preferences (<code>NERelayManager</code>).",
      "privacy.l3": "<strong>No Sale or Disclosure of User Data:</strong> We do not sell, rent, use, or disclose user network data to any third party for any purpose.",
      "privacy.h3": "3. Optional Platform Services",
      "privacy.p3": "If you explicitly enable optional Apple iCloud synchronization in future Pro versions of the Lesto client, your relay configuration profiles are encrypted and synced solely through your personal Apple iCloud container under Apple&rsquo;s iCloud Privacy Policy.",
      "privacy.h4": "4. Support Communications",
      "privacy.p4": "If you email us at <a href=\"mailto:support@uselesto.com\" style=\"color: var(--accent);\">support@uselesto.com</a>, we use your email address and message solely to respond to your support request and do not share it with third parties.",
      "privacy.h5": "5. Contact",
      "privacy.p5": "<strong>Beijing Nightsnack Network Technology Co., Ltd. (北京霄晔网络科技有限公司)</strong><br>Website: <a href=\"https://uselesto.com\" style=\"color: var(--accent);\">https://uselesto.com</a><br>Email: <a href=\"mailto:support@uselesto.com\" style=\"color: var(--accent);\">support@uselesto.com</a>"
    },

    "zh-CN": {
      "_title_home": "Lesto — 为 Apple 设备打造的私有网络中继",
      "_desc_home": "纯 Rust 编写的自托管 Apple Network Relay (HTTP/3 & HTTP/2 MASQUE) 服务端，搭配 Apple 原生 NERelayManager 集成。零系统通道冲突，零后台耗电。",
      "_title_privacy": "隐私政策 — Lesto",
      "_desc_privacy": "北京霄晔网络科技有限公司（Beijing Nightsnack Network Technology Co., Ltd.）Lesto 软件产品隐私政策。",

      "nav.overview": "概览",
      "nav.architecture": "架构特性",
      "nav.compare": "方案对比",
      "nav.quickstart": "快速部署",
      "nav.privacy": "隐私政策",
      "nav.github": "GitHub",

      "hero.eyebrow": "Apple 网络中继 &middot; RFC 9298 MASQUE",
      "hero.title": "私有内网访问，原生融入 Apple。",
      "hero.sub": "Lesto 基于 HTTP/3 MASQUE 协议，将你的 iPhone、iPad、Mac 与 Apple TV 无缝连接至自托管基础设施——不占用系统 VPN 通道，也无需后台常驻运行。",
      "hero.ctaPrimary": "部署 lestod",
      "hero.ctaSecondary": "前往 GitHub &rsaquo;",
      "hero.topoStatus": "受信任 Wi-Fi 自动直连 &middot; 离开内网自动经中继访问",
      "hero.node1Label": "Apple 设备",
      "hero.node1Title": "Network.framework",
      "hero.node1Meta": "iOS 17+、macOS 14+、tvOS 17+、visionOS 1+ &middot; NERelayManager &middot; 本地合成 DNS",
      "hero.link1Top": "H3 QUIC / H2",
      "hero.link1Bottom": "mTLS 双向认证 &middot; :8443",
      "hero.node2Label": "自托管边缘网关",
      "hero.node2Title": "lestod (纯 Rust)",
      "hero.node2Meta": "单一静态二进制 &middot; 内存实时吊销 &middot; 白名单访问控制与 SSRF 防护",
      "hero.link2Top": "本地 DNS",
      "hero.link2Bottom": "局域网直达",
      "hero.node3Label": "私有基础设施",
      "hero.node3Title": "你的内部服务",
      "hero.node3Meta": "NAS、Jellyfin、SSH、Git、内部面板 &middot; 永不暴露于公网 DNS",

      "keynote.kicker": "天生原生",
      "keynote.title": "零系统通道冲突。<br>零后台电量消耗。",
      "keynote.sub": "与独占系统 VPN 通道并长期驻留内存的包隧道客户端不同，Lesto 直接配置 Apple 原生网络中继协议栈，完成配置即可退居幕后。",
      "keynote.stat1Title": "后台常驻应用进程",
      "keynote.stat1Desc": "通过 <code>NERelayManager</code> 写入系统配置后，所有连接均由 Apple 操作系统内核网络栈原生接管。随时彻底关闭 App，私有服务访问依旧无缝在线。",
      "keynote.stat2Title": "单一边缘端口 (:8443)",
      "keynote.stat2Desc": "单端口同时提供 HTTP/3 QUIC（<code>CONNECT</code> 与 RFC 9298 <code>CONNECT-UDP</code>）及 HTTP/2 自动回退。客户端本地合成 DNS，彻底告别外置 DoT 与 CoreDNS。",
      "keynote.stat3Title": "设备证书实时吊销",
      "keynote.stat3Desc": "一机一证 TLS 1.3 mTLS 双向认证，强制关闭 0-RTT 与会话票据恢复。设备遗失时执行吊销指令，内存校验器秒级生效，无需重启服务。",

      "bento.kicker": "端到端精工设计",
      "bento.title": "私有中继所需的一切。<br>不多，亦不少。",
      "bento.sub": "源自真实路由器内核、蜂窝 IPv6 网络与高码率 4K 影音串流场景下的生产级工程打磨。",
      "bento.c1Title": "释放描述文件无法触及的能力。",
      "bento.c1Desc": "Apple 传统的 <code>.mobileconfig</code> 与 iOS 27 声明式中继规范均未开放 <code>OnDemandRules</code> 与合成 DNS 前缀。将 <code>lestod</code> 与原生 Lesto 客户端配合使用，即可解锁受信任 Wi-Fi 自动直连与免公网解析的私有域名路由。",
      "bento.c2Title": "纯 Rust 打造。<br>单一静态二进制。",
      "bento.c2Desc": "基于 <code>quinn</code>、<code>h3</code>、<code>hyper</code> 与 <code>rustls</code> 构建，零 C 语言、BoringSSL 或 Envoy 运行时依赖。轻松部署于 OpenWrt 路由器、树莓派、NAS 及各类 Linux 服务器。",
      "bento.c3Title": "四层零信任纵深防御。",
      "bento.c3Desc": "内置自签 Device CA 强制校验 TLS 1.3 客户端证书，支持序列号实时吊销、常量时间令牌头校验，以及默认拒绝的目标白名单与上游 SSRF 拦截。",
      "bento.c4Title": "为真实路由器与 4K 串流深度调优。",
      "bento.c4Desc": "依托 Tokio 纳秒级 <code>CLOCK_MONOTONIC</code> 定时器，规避 <code>CONFIG_HZ=100</code> 路由器内核下的 10ms QUIC 调度坍塌；默认关闭 UDP GSO 适配 PPPoE MTU 1492，并内置 4&nbsp;MiB 单流 / 16&nbsp;MiB 连接窗口与蜂窝 NAT HTTP/2 心跳保活。",
      "bento.c4Pill1": "PPPoE MTU 1492 安全",
      "bento.c4Pill2": "4 MiB / 16 MiB 流控窗口",
      "bento.c4Pill3": "IPv4/IPv6 自动回退建连",

      "compare.kicker": "为何选择 Lesto",
      "compare.title": "架构对比，一目了然。",
      "compare.sub": "专为 iOS 17 至 iOS 27 现代 Apple Network Extension 能力演进路径量身打造。",
      "compare.th1": "核心能力",
      "compare.th2": "Lesto（lestod + 原生客户端）",
      "compare.th3": ".mobileconfig / DDM 描述文件",
      "compare.th4": "包隧道（Packet-Tunnel）客户端",
      "compare.r1c1": "与现有 VPN / 代理配置共存",
      "compare.r1c2": "<span class=\"check\">&#10003; 支持</span>（不占用系统 VPN 通道）",
      "compare.r1c3": "<span class=\"check\">&#10003; 支持</span>",
      "compare.r1c4": "不支持（独占系统 VPN 通道）",
      "compare.r2c1": "是否需要后台常驻进程",
      "compare.r2c2": "<span class=\"check\">&#10003; 无需</span>（系统原生协议栈接管）",
      "compare.r2c3": "<span class=\"check\">&#10003; 无需</span>",
      "compare.r2c4": "需网络扩展进程持续常驻",
      "compare.r3c1": "受信任 Wi-Fi 自动直连（<code>OnDemandRules</code>）",
      "compare.r3c2": "<span class=\"check\">&#10003; 原生支持</span>（回家真正局域网直连）",
      "compare.r3c3": "Apple 描述文件规范不支持",
      "compare.r3c4": "<span class=\"check\">&#10003; 支持</span>",
      "compare.r4c1": "无需公网 DNS 或外置 DoT 解析私有域名",
      "compare.r4c2": "<span class=\"check\">&#10003; 原生内置</span>（客户端本地合成 DNS）",
      "compare.r4c3": "需额外部署 DoT 或公网泛解析",
      "compare.r4c4": "<span class=\"check\">&#10003; 支持</span>",
      "compare.r5c1": "面向 iOS 27 的长期兼容性",
      "compare.r5c2": "<span class=\"check\">&#10003; 完整支持</span>（<code>NERelayManager</code>）",
      "compare.r5c3": "<code>.mobileconfig</code> 在 iOS 27 起标记弃用",
      "compare.r5c4": "<span class=\"check\">&#10003; 支持</span>",

      "qs.kicker": "开源核心 &middot; 自主托管",
      "qs.title": "三条命令，即刻启程。",
      "qs.sub": "<code>lestod</code> MASQUE 服务端与设备配对协议基于 Apache-2.0 协议开源，自托管永久免费。",
      "qs.termTitle": "lestod &mdash; 自托管快速上手",
      "qs.copy": "复制",
      "qs.copied": "已复制",
      "qs.c1": "# 1. 初始化内置 Device CA、配置文件与目标白名单",
      "qs.c2": "# 2. 为指定设备签发专属 mTLS 证书与配对包",
      "qs.c3": "# 3. 在 :8443 端口启动 HTTP/3 + HTTP/2 双栈 MASQUE 中继",
      "qs.platforms": "原生客户端即将登陆 <strong>iOS 17+</strong>、<strong>iPadOS 17+</strong>、<strong>macOS 14+</strong>、<strong>tvOS 17+</strong> 与 <strong>visionOS 1+</strong>。",

      "footer.desc": "面向私有基础设施的自托管 Apple Network Relay（HTTP/3 &amp; HTTP/2 MASQUE）服务端与 Apple 原生客户端。",
      "footer.colProduct": "产品",
      "footer.colDev": "开发者",
      "footer.colLegal": "法律与隐私",
      "footer.ghOrg": "GitHub 开源组织",
      "footer.license": "Apache-2.0 开源协议",
      "footer.privacy": "隐私政策",
      "footer.contact": "联系我们",
      "footer.copyright": "<strong>版权所有 &copy; 2026 北京霄晔网络科技有限公司（Beijing Nightsnack Network Technology Co., Ltd.）。</strong>保留所有权利。",
      "footer.trademark": "Apple、iPhone、iPad、Mac、Apple TV、iOS、macOS、tvOS 和 visionOS 均为 Apple Inc. 在美国及其他国家或地区注册的商标。Lesto 为独立开发的软件产品，与 Apple Inc. 不存在任何隶属、赞助或背书关系。",
      "footer.backHome": "返回 Lesto 首页",

      "privacy.title": "隐私政策",
      "privacy.updated": "生效日期：2026 年 12 月 18 日 &middot; 北京霄晔网络科技有限公司",
      "privacy.intro": "Lesto 围绕严格的自托管与零遥测架构设计。本隐私政策说明<strong>北京霄晔网络科技有限公司（Beijing Nightsnack Network Technology Co., Ltd.）</strong>如何处理与 Lesto 官方网站（<code>uselesto.com</code>）、开源服务端软件 <code>lestod</code> 及 Apple 平台 Lesto 客户端应用相关的信息。",
      "privacy.h1": "1. 自托管流量完全归你所有",
      "privacy.p1": "当你使用 Lesto 将你的 Apple 设备连接至自托管的 <code>lestod</code> 网关时，所有网络流量、DNS 查询、客户端 mTLS 证书及认证令牌均仅在你自己的设备与服务器之间直接传输。北京霄晔网络科技有限公司不针对自托管部署运营任何中转服务器，亦无法观察、拦截、审查或记录你的网络流量。",
      "privacy.h2": "2. 零数据收集与零第三方共享",
      "privacy.l1": "<strong>无遥测与行为追踪：</strong>Lesto 官网与客户端应用不嵌入任何广告 SDK、跨应用追踪器或行为分析 Cookie。",
      "privacy.l2": "<strong>本地安全存储：</strong>导入 Lesto 客户端的设备身份证书（PKCS#12）与中继令牌仅保存在 Apple 设备本地钥匙串（Keychain）及系统网络扩展配置（<code>NERelayManager</code>）中。",
      "privacy.l3": "<strong>绝不出售或披露用户数据：</strong>我们不会以任何目的向任何第三方出售、出租、使用或披露用户的网络数据。",
      "privacy.h3": "3. 可选平台同步服务",
      "privacy.p3": "如你在未来发布的 Lesto 客户端专业版中主动开启可选的 Apple iCloud 同步功能，你的中继配置文件将仅通过你的个人 Apple iCloud 容器加密同步，并受 Apple iCloud 隐私政策约束。",
      "privacy.h4": "4. 技术支持沟通",
      "privacy.p4": "如果你通过电子邮件 <a href=\"mailto:support@uselesto.com\" style=\"color: var(--accent);\">support@uselesto.com</a> 联系我们，我们仅将你的电子邮箱地址与邮件内容用于回复你的技术支持请求，不会向任何第三方共享。",
      "privacy.h5": "5. 联系方式",
      "privacy.p5": "<strong>北京霄晔网络科技有限公司（Beijing Nightsnack Network Technology Co., Ltd.）</strong><br>官方网站：<a href=\"https://uselesto.com\" style=\"color: var(--accent);\">https://uselesto.com</a><br>支持邮箱：<a href=\"mailto:support@uselesto.com\" style=\"color: var(--accent);\">support@uselesto.com</a>"
    }
  };

  function normalizeLang(raw) {
    if (!raw) return null;
    var lower = String(raw).toLowerCase();
    if (lower === "zh" || lower.indexOf("zh-") === 0) return "zh-CN";
    if (lower === "en" || lower.indexOf("en-") === 0) return "en";
    return null;
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalizeLang(params.get("lang"));
      if (fromQuery) {
        try { localStorage.setItem(STORAGE_KEY, fromQuery); } catch (_) {}
        return fromQuery;
      }
    } catch (_) {}

    try {
      var saved = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch (_) {}

    var navLangs = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || "en"];

    for (var i = 0; i < navLangs.length; i++) {
      var matched = normalizeLang(navLangs[i]);
      if (matched) return matched;
    }
    return "en";
  }

  var currentLang = detectInitialLang();

  function t(key) {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.en[key];
  }

  function applyLang(lang, persist) {
    if (SUPPORTED.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    document.documentElement.lang = lang;

    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
      try {
        var url = new URL(window.location.href);
        url.searchParams.set("lang", lang === "zh-CN" ? "zh" : "en");
        window.history.replaceState(null, "", url.toString());
      } catch (_) {}
    }

    var pageType = document.body.getAttribute("data-page") || "home";
    var titleKey = pageType === "privacy" ? "_title_privacy" : "_title_home";
    var descKey = pageType === "privacy" ? "_desc_privacy" : "_desc_home";

    var titleText = t(titleKey);
    if (titleText) document.title = titleText;

    var descEl = document.querySelector('meta[name="description"]');
    var descText = t(descKey);
    if (descEl && descText) descEl.setAttribute("content", descText);

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var key = el.getAttribute("data-i18n");
      var val = t(key);
      if (val !== undefined) {
        if (el.hasAttribute("data-i18n-html")) {
          el.innerHTML = val;
        } else {
          el.textContent = val;
        }
      }
    }

    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var j = 0; j < buttons.length; j++) {
      var btn = buttons[j];
      var isActive = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function bindEvents() {
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        applyLang(this.getAttribute("data-set-lang"), true);
      });
    }

    var copyBtn = document.getElementById("copy-cli");
    var pre = document.getElementById("cli-snippet");
    if (copyBtn && pre) {
      copyBtn.addEventListener("click", function () {
        var text = pre.innerText;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            copyBtn.textContent = t("qs.copied");
            setTimeout(function () {
              copyBtn.textContent = t("qs.copy");
            }, 1800);
          });
        }
      });
    }
  }

  applyLang(currentLang, false);
  bindEvents();
})();
