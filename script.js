/**
 * ==========================================================================
 * MY NETWORK INFORMATION DASHBOARD - CORE SCRIPT
 * Production-Ready Vanilla JavaScript Implementation
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Global State Storage
  const state = {
    networkData: null,
    isOnline: navigator.onLine,
    uaExpanded: false,
    latency: null
  };

  // DOM Cache
  const DOM = {
    // Header & Quick Bar
    headerStatusBadge: document.getElementById('header-status-badge'),
    headerStatusText: document.getElementById('header-status-text'),
    latencyContainer: document.getElementById('latency-container'),
    latencyValue: document.getElementById('latency-value'),
    quickIp: document.getElementById('quick-ip'),
    quickLocation: document.getElementById('quick-location'),
    quickIsp: document.getElementById('quick-isp'),
    quickSystem: document.getElementById('quick-system'),
    exportBtn: document.getElementById('export-btn'),
    errorBanner: document.getElementById('error-banner'),
    errorMessage: document.getElementById('error-message'),
    retryBtn: document.getElementById('retry-btn'),

    // Card 1: IP
    skelIp: document.getElementById('skel-ip'),
    ipDisplayContainer: document.getElementById('ip-display-container'),
    valIp: document.getElementById('val-ip'),
    valIpType: document.getElementById('val-ip-type'),
    copyIpBtn: document.getElementById('copy-ip-btn'),
    refreshBtn: document.getElementById('refresh-btn'),

    // Card 2: Location
    skelLocation: document.getElementById('skel-location'),
    listLocation: document.getElementById('list-location'),
    valFlag: document.getElementById('val-flag'),
    valCountry: document.getElementById('val-country'),
    valState: document.getElementById('val-state'),
    valCity: document.getElementById('val-city'),
    valPostal: document.getElementById('val-postal'),
    valLat: document.getElementById('val-lat'),
    valLon: document.getElementById('val-lon'),
    mapLinkContainer: document.getElementById('map-link-container'),
    mapLink: document.getElementById('map-link'),

    // Card 3: ISP
    skelIsp: document.getElementById('skel-isp'),
    listIsp: document.getElementById('list-isp'),
    valIspName: document.getElementById('val-isp-name'),
    valOrg: document.getElementById('val-org'),
    valAsn: document.getElementById('val-asn'),

    // Card 4: Browser
    valBrowserName: document.getElementById('val-browser-name'),
    valBrowserVersion: document.getElementById('val-browser-version'),
    valBrowserEngine: document.getElementById('val-browser-engine'),
    valBrowserTag: document.getElementById('val-browser-tag'),

    // Card 5: OS
    valOsName: document.getElementById('val-os-name'),
    valOsArch: document.getElementById('val-os-arch'),

    // Card 6: Device
    valDeviceType: document.getElementById('val-device-type'),
    valTouchSupport: document.getElementById('val-touch-support'),
    valCpuCores: document.getElementById('val-cpu-cores'),
    valRamEst: document.getElementById('val-ram-est'),

    // Card 7: Screen
    valScreenRes: document.getElementById('val-screen-res'),
    valViewportRes: document.getElementById('val-viewport-res'),
    valPixelRatio: document.getElementById('val-pixel-ratio'),
    valColorDepth: document.getElementById('val-color-depth'),

    // Card 8: Timezone
    valCurrentTime: document.getElementById('val-current-time'),
    valCurrentDate: document.getElementById('val-current-date'),
    valTimezone: document.getElementById('val-timezone'),
    valUtcOffset: document.getElementById('val-utc-offset'),

    // Card 9: Connection
    valConnType: document.getElementById('val-conn-type'),
    valConnEffective: document.getElementById('val-conn-effective'),
    valConnDownlink: document.getElementById('val-conn-downlink'),
    valConnRtt: document.getElementById('val-conn-rtt'),

    // Card 10: Online Status
    statusHugeBox: document.getElementById('status-huge-box'),
    valOnlineText: document.getElementById('val-online-text'),
    valOnlineDesc: document.getElementById('val-online-desc'),

    // Card 11: Language
    valPrimaryLang: document.getElementById('val-primary-lang'),
    valLangCode: document.getElementById('val-lang-code'),
    valAllLangs: document.getElementById('val-all-langs'),

    // Card 12: Platform
    valPlatformStr: document.getElementById('val-platform-str'),
    valCookiesStatus: document.getElementById('val-cookies-status'),
    valDntStatus: document.getElementById('val-dnt-status'),

    // Card 13: User Agent
    valUaShort: document.getElementById('val-user-agent-short'),
    valUaFull: document.getElementById('val-user-agent-full'),
    toggleUaBtn: document.getElementById('toggle-ua-btn'),
    toggleUaText: document.getElementById('toggle-ua-text'),
    copyUaBtn: document.getElementById('copy-ua-btn'),

    // Toast Container
    toastContainer: document.getElementById('toast-container')
  };

  /* ==========================================================================
     INIT & BOOTSTRAP
     ========================================================================== */

  function init() {
    setupEventListeners();
    startClock();
    detectClientInformation();
    fetchNetworkData();
  }

  /* ==========================================================================
     EVENT LISTENERS & BINDINGS
     ========================================================================== */

  function setupEventListeners() {
    // Copy IP
    DOM.copyIpBtn.addEventListener('click', copyIpAddress);

    // Refresh Data
    DOM.refreshBtn.addEventListener('click', () => {
      animateRefreshIcon();
      fetchNetworkData();
    });

    // Retry Button
    DOM.retryBtn.addEventListener('click', () => {
      DOM.errorBanner.classList.add('hidden');
      fetchNetworkData();
    });

    // Toggle User Agent Expand
    DOM.toggleUaBtn.addEventListener('click', toggleUserAgentView);

    // Copy User Agent
    DOM.copyUaBtn.addEventListener('click', copyUserAgentString);

    // Export JSON
    DOM.exportBtn.addEventListener('click', exportNetworkReport);

    // Window Resize -> Update Screen Specs
    window.addEventListener('resize', updateScreenInfo);

    // Network Connectivity Listeners
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    // Ripple effect on buttons
    document.querySelectorAll('.ripple-btn').forEach(btn => {
      btn.addEventListener('click', createRippleEffect);
    });
  }

  /* ==========================================================================
     1. NETWORK DATA FETCHING (IP, Location, ISP, Timezone)
     ========================================================================== */

  async function fetchNetworkData() {
    showLoadingSkeletons();
    DOM.errorBanner.classList.add('hidden');

    const startTime = performance.now();

    try {
      // Primary API endpoint (ipwho.is - free, HTTPS, no API key required)
      const response = await fetch('https://ipwho.is/', { cache: 'no-cache' });
      const endTime = performance.now();
      state.latency = Math.round(endTime - startTime);
      DOM.latencyValue.textContent = `${state.latency} ms`;

      if (!response.ok) {
        throw new Error(`HTTP Error ${response.status}`);
      }

      const data = await response.json();

      if (data.success === false) {
        // Fallback API if primary returns failure
        await fetchFallbackNetworkData();
        return;
      }

      state.networkData = data;
      renderNetworkData(data);
    } catch (err) {
      console.warn('Primary IP API failed, attempting fallback...', err);
      await fetchFallbackNetworkData();
    }
  }

  // Fallback API handler using ipapi.co
  async function fetchFallbackNetworkData() {
    try {
      const startTime = performance.now();
      const response = await fetch('https://ipapi.co/json/', { cache: 'no-cache' });
      const endTime = performance.now();
      state.latency = Math.round(endTime - startTime);
      DOM.latencyValue.textContent = `${state.latency} ms`;

      if (!response.ok) throw new Error('Fallback API also failed');

      const data = await response.json();
      
      // Map ipapi.co response to standardized schema
      const mappedData = {
        ip: data.ip,
        type: data.version || 'IPv4',
        country: data.country_name,
        country_code: data.country_code,
        region: data.region,
        city: data.city,
        postal: data.postal,
        latitude: data.latitude,
        longitude: data.longitude,
        connection: {
          isp: data.org || data.asn,
          org: data.org,
          asn: data.asn
        },
        timezone: {
          id: data.timezone,
          utc: data.utc_offset
        },
        flag: {
          emoji: getFlagEmoji(data.country_code)
        }
      };

      state.networkData = mappedData;
      renderNetworkData(mappedData);
    } catch (fallbackErr) {
      console.error('All Network API requests failed:', fallbackErr);
      showErrorState('Unable to fetch network information. Please check your connection.');
    }
  }

  /* ==========================================================================
     2. DATA RENDERING & DOM UPDATES
     ========================================================================== */

  function renderNetworkData(data) {
    hideLoadingSkeletons();

    // CARD 1: Public IP
    DOM.valIp.textContent = data.ip || 'Unavailable';
    DOM.valIpType.textContent = data.type || (data.ip && data.ip.includes(':') ? 'IPv6' : 'IPv4 Public');
    DOM.quickIp.textContent = data.ip || 'Unknown';

    // CARD 2: Location
    DOM.valCountry.textContent = data.country ? `${data.country} (${data.country_code || ''})` : 'Unknown';
    DOM.valState.textContent = data.region || 'Unknown';
    DOM.valCity.textContent = data.city || 'Unknown';
    DOM.valPostal.textContent = data.postal || 'N/A';
    DOM.valLat.textContent = data.latitude ? data.latitude.toFixed(4) : 'N/A';
    DOM.valLon.textContent = data.longitude ? data.longitude.toFixed(4) : 'N/A';

    // Country Flag Emoji
    const flagEmoji = data.flag?.emoji || getFlagEmoji(data.country_code) || '🌐';
    DOM.valFlag.textContent = flagEmoji;

    // Map Link
    if (data.latitude && data.longitude) {
      DOM.mapLink.href = `https://www.openstreetmap.org/?mlat=${data.latitude}&mlon=${data.longitude}#map=12/${data.latitude}/${data.longitude}`;
      DOM.mapLinkContainer.classList.remove('hidden');
    } else {
      DOM.mapLinkContainer.classList.add('hidden');
    }

    DOM.quickLocation.textContent = [data.city, data.country].filter(Boolean).join(', ') || 'Unknown';

    // CARD 3: ISP
    const ispName = data.connection?.isp || data.isp || 'Unknown ISP';
    const orgName = data.connection?.org || data.org || 'N/A';
    const asn = data.connection?.asn ? `AS${data.connection.asn}` : (data.asn || 'N/A');

    DOM.valIspName.textContent = ispName;
    DOM.valOrg.textContent = orgName;
    DOM.valAsn.textContent = asn;
    DOM.quickIsp.textContent = ispName;

    // CARD 8: Timezone override if returned by API
    if (data.timezone?.id) {
      DOM.valTimezone.textContent = data.timezone.id;
    }
    if (data.timezone?.utc) {
      DOM.valUtcOffset.textContent = data.timezone.utc;
    }
  }

  function showLoadingSkeletons() {
    // Show Skeletons
    DOM.skelIp.classList.remove('hidden');
    DOM.skelLocation.classList.remove('hidden');
    DOM.skelIsp.classList.remove('hidden');

    // Hide Actual Lists
    DOM.ipDisplayContainer.classList.add('hidden');
    DOM.listLocation.classList.add('hidden');
    DOM.listIsp.classList.add('hidden');
  }

  function hideLoadingSkeletons() {
    DOM.skelIp.classList.add('hidden');
    DOM.skelLocation.classList.add('hidden');
    DOM.skelIsp.classList.add('hidden');

    DOM.ipDisplayContainer.classList.remove('hidden');
    DOM.listLocation.classList.remove('hidden');
    DOM.listIsp.classList.remove('hidden');
  }

  function showErrorState(msg) {
    hideLoadingSkeletons();
    DOM.errorMessage.textContent = msg;
    DOM.errorBanner.classList.remove('hidden');

    DOM.valIp.textContent = 'Fetch Failed';
    DOM.quickIp.textContent = 'Offline / Error';
  }

  /* ==========================================================================
     3. CLIENT DETECTIONS (Browser, OS, Device, Screen, Connection, Platform)
     ========================================================================== */

  function detectClientInformation() {
    const ua = navigator.userAgent;

    // --- CARD 4: Browser Detection ---
    const browserInfo = parseBrowser(ua);
    DOM.valBrowserName.textContent = browserInfo.name;
    DOM.valBrowserVersion.textContent = browserInfo.version;
    DOM.valBrowserEngine.textContent = browserInfo.engine;
    DOM.valBrowserTag.textContent = browserInfo.name;

    // --- CARD 5: Operating System Detection ---
    const osInfo = parseOS(ua);
    DOM.valOsName.textContent = osInfo.name;
    DOM.valOsArch.textContent = osInfo.arch;

    // Quick Summary System
    DOM.quickSystem.textContent = `${browserInfo.name} on ${osInfo.name}`;

    // --- CARD 6: Device Information ---
    const deviceType = detectDeviceType(ua);
    DOM.valDeviceType.textContent = deviceType;
    DOM.valTouchSupport.textContent = ('ontouchstart' in window || navigator.maxTouchPoints > 0) ? `Supported (${navigator.maxTouchPoints || 1} points)` : 'Not Supported';
    DOM.valCpuCores.textContent = navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} Cores` : 'Unknown';
    DOM.valRamEst.textContent = navigator.deviceMemory ? `~${navigator.deviceMemory} GB` : 'Standard';

    // --- CARD 7: Screen Specs ---
    updateScreenInfo();

    // --- CARD 8: Timezone Setup ---
    try {
      const userTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      DOM.valTimezone.textContent = userTz || 'Local Timezone';

      const offsetMinutes = new Date().getTimezoneOffset();
      const offsetHours = Math.abs(Math.floor(offsetMinutes / 60));
      const offsetMins = Math.abs(offsetMinutes % 60);
      const sign = offsetMinutes <= 0 ? '+' : '-';
      DOM.valUtcOffset.textContent = `UTC${sign}${String(offsetHours).padStart(2, '0')}:${String(offsetMins).padStart(2, '0')}`;
    } catch (e) {
      DOM.valTimezone.textContent = 'Local Time';
    }

    // --- CARD 9: Network Connection API ---
    updateNetworkConnectionInfo();

    // --- CARD 10: Online Status ---
    updateOnlineStatus();

    // --- CARD 11: Languages ---
    const primaryLang = navigator.language || 'en-US';
    DOM.valLangCode.textContent = primaryLang;
    DOM.valPrimaryLang.textContent = getLanguageDisplayName(primaryLang);
    DOM.valAllLangs.textContent = (navigator.languages || [primaryLang]).join(', ');

    // --- CARD 12: Platform ---
    DOM.valPlatformStr.textContent = navigator.platform || 'Unknown Platform';
    DOM.valCookiesStatus.textContent = navigator.cookieEnabled ? 'Enabled' : 'Disabled';
    DOM.valDntStatus.textContent = (navigator.doNotTrack === '1' || window.doNotTrack === '1') ? 'Enabled' : 'Disabled / Unspecified';

    // --- CARD 13: User Agent String ---
    DOM.valUaShort.textContent = truncateString(ua, 75);
    DOM.valUaFull.textContent = ua;
  }

  function updateScreenInfo() {
    const screenWidth = window.screen.width;
    const screenHeight = window.screen.height;
    const vpWidth = window.innerWidth;
    const vpHeight = window.innerHeight;
    const dpr = window.devicePixelRatio || 1;
    const colorDepth = window.screen.colorDepth || 24;

    DOM.valScreenRes.textContent = `${screenWidth} × ${screenHeight}`;
    DOM.valViewportRes.textContent = `${vpWidth} × ${vpHeight}`;
    DOM.valPixelRatio.textContent = `${dpr.toFixed(1)}x (${dpr > 1.5 ? 'High DPR / Retina' : 'Standard'})`;
    DOM.valColorDepth.textContent = `${colorDepth}-bit`;
  }

  function updateNetworkConnectionInfo() {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

    if (conn) {
      DOM.valConnType.textContent = conn.type ? capitalizeFirst(conn.type) : (conn.effectiveType ? `${conn.effectiveType.toUpperCase()} Network` : 'Wi-Fi / Ethernet');
      DOM.valConnEffective.textContent = conn.effectiveType ? conn.effectiveType.toUpperCase() : '4G';
      DOM.valConnDownlink.textContent = conn.downlink ? `${conn.downlink} Mbps` : 'N/A';
      DOM.valConnRtt.textContent = conn.rtt ? `${conn.rtt} ms` : 'N/A';
    } else {
      DOM.valConnType.textContent = 'Wi-Fi / Ethernet (Standard)';
      DOM.valConnEffective.textContent = 'High Speed (4G/5G)';
      DOM.valConnDownlink.textContent = 'Estimated > 10 Mbps';
      DOM.valConnRtt.textContent = '< 50 ms';
    }
  }

  /* ==========================================================================
     4. UTILITY PARSERS (Browser, OS, Device)
     ========================================================================== */

  function parseBrowser(ua) {
    let name = 'Unknown Browser';
    let version = '1.0';
    let engine = 'Unknown Engine';

    if (ua.includes('Firefox/')) {
      name = 'Firefox';
      version = ua.split('Firefox/')[1].split(' ')[0];
      engine = 'Gecko';
    } else if (ua.includes('Edg/')) {
      name = 'Microsoft Edge';
      version = ua.split('Edg/')[1].split(' ')[0];
      engine = 'Blink';
    } else if (ua.includes('OPR/') || ua.includes('Opera/')) {
      name = 'Opera';
      version = (ua.split('OPR/')[1] || ua.split('Opera/')[1]).split(' ')[0];
      engine = 'Blink';
    } else if (ua.includes('Vivaldi/')) {
      name = 'Vivaldi';
      version = ua.split('Vivaldi/')[1].split(' ')[0];
      engine = 'Blink';
    } else if (ua.includes('Brave')) {
      name = 'Brave';
      version = 'Latest';
      engine = 'Blink';
    } else if (ua.includes('Chrome/')) {
      name = 'Google Chrome';
      version = ua.split('Chrome/')[1].split(' ')[0];
      engine = 'Blink';
    } else if (ua.includes('Safari/') && !ua.includes('Chrome')) {
      name = 'Safari';
      version = (ua.split('Version/')[1] || ua.split('Safari/')[1]).split(' ')[0];
      engine = 'WebKit';
    }

    return { name, version, engine };
  }

  function parseOS(ua) {
    let name = 'Unknown OS';
    let arch = '64-bit';

    if (ua.includes('Windows NT 10.0')) {
      name = 'Windows 10 / 11';
    } else if (ua.includes('Windows NT 6.3')) {
      name = 'Windows 8.1';
    } else if (ua.includes('Windows NT 6.1')) {
      name = 'Windows 7';
    } else if (ua.includes('Mac OS X')) {
      const match = ua.match(/Mac OS X (\d+[._]\d+[._]?\d*)/);
      name = match ? `macOS ${match[1].replace(/_/g, '.')}` : 'macOS';
    } else if (ua.includes('Android')) {
      const match = ua.match(/Android (\d+(\.\d+)?)/);
      name = match ? `Android ${match[1]}` : 'Android';
    } else if (ua.includes('iPhone') || ua.includes('iPad')) {
      name = 'iOS';
    } else if (ua.includes('Linux')) {
      name = 'Linux';
    } else if (ua.includes('CrOS')) {
      name = 'ChromeOS';
    }

    if (ua.includes('x86_64') || ua.includes('Win64') || ua.includes('x64')) {
      arch = 'x86_64 (64-bit)';
    } else if (ua.includes('arm64') || ua.includes('aarch64')) {
      arch = 'ARM64 (64-bit)';
    } else if (ua.includes('i686') || ua.includes('WOW64')) {
      arch = '32-bit';
    }

    return { name, arch };
  }

  function detectDeviceType(ua) {
    if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
      return 'Tablet';
    }
    if (/Mobile|iP(hone|od)|Android|BlackBerry|IEMobile|Kindle|Silk-Accelerated|(hpw|web)OS|Opera M(obi|ini)/.test(ua)) {
      return 'Mobile Phone';
    }
    return 'Desktop / Laptop';
  }

  /* ==========================================================================
     5. TIME & CLOCK UPDATER
     ========================================================================== */

  function startClock() {
    function updateClock() {
      const now = new Date();
      
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      });

      const dateStr = now.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });

      DOM.valCurrentTime.textContent = timeStr;
      DOM.valCurrentDate.textContent = dateStr;
    }

    updateClock();
    setInterval(updateClock, 1000);
  }

  /* ==========================================================================
     6. ACTIONS & INTERACTION HANDLERS
     ========================================================================== */

  function copyIpAddress() {
    const ip = DOM.valIp.textContent;
    if (!ip || ip === '0.0.0.0' || ip === 'Detecting...') {
      showToast('No IP address available to copy.', 'warning');
      return;
    }

    navigator.clipboard.writeText(ip).then(() => {
      showToast('Public IP Address copied to clipboard!');
      
      // Temporary button feedback
      const originalText = DOM.copyIpBtn.querySelector('span').textContent;
      DOM.copyIpBtn.querySelector('span').textContent = 'Copied!';
      setTimeout(() => {
        DOM.copyIpBtn.querySelector('span').textContent = originalText;
      }, 2000);
    }).catch(() => {
      showToast('Failed to copy IP address.', 'error');
    });
  }

  function copyUserAgentString() {
    const ua = DOM.valUaFull.textContent || navigator.userAgent;
    navigator.clipboard.writeText(ua).then(() => {
      showToast('User Agent string copied to clipboard!');
    }).catch(() => {
      showToast('Failed to copy User Agent.', 'error');
    });
  }

  function toggleUserAgentView() {
    state.uaExpanded = !state.uaExpanded;

    if (state.uaExpanded) {
      DOM.valUaShort.classList.add('hidden');
      DOM.valUaFull.classList.remove('hidden');
      DOM.toggleUaText.textContent = 'Collapse ▲';
      DOM.toggleUaBtn.setAttribute('aria-expanded', 'true');
    } else {
      DOM.valUaShort.classList.remove('hidden');
      DOM.valUaFull.classList.add('hidden');
      DOM.toggleUaText.textContent = 'Show More ▼';
      DOM.toggleUaBtn.setAttribute('aria-expanded', 'false');
    }
  }

  function animateRefreshIcon() {
    const icon = DOM.refreshBtn.querySelector('.refresh-icon');
    icon.classList.add('spinning');
    setTimeout(() => {
      icon.classList.remove('spinning');
    }, 1000);
  }

  function updateOnlineStatus() {
    state.isOnline = navigator.onLine;

    if (state.isOnline) {
      DOM.headerStatusBadge.className = 'status-badge online';
      DOM.headerStatusText.textContent = 'Online';

      DOM.statusHugeBox.className = 'online-indicator-huge online';
      DOM.valOnlineText.textContent = '🟢 Online';
      DOM.valOnlineDesc.textContent = 'Connected to internet network and reachable.';
    } else {
      DOM.headerStatusBadge.className = 'status-badge offline';
      DOM.headerStatusText.textContent = 'Offline';

      DOM.statusHugeBox.className = 'online-indicator-huge offline';
      DOM.valOnlineText.textContent = '🔴 Offline';
      DOM.valOnlineDesc.textContent = 'Internet connection lost. Reconnecting...';

      showToast('Internet connection lost.', 'error');
    }
  }

  function exportNetworkReport() {
    const reportData = {
      timestamp: new Date().toISOString(),
      publicIP: DOM.valIp.textContent,
      location: {
        country: DOM.valCountry.textContent,
        state: DOM.valState.textContent,
        city: DOM.valCity.textContent,
        postalCode: DOM.valPostal.textContent,
        latitude: DOM.valLat.textContent,
        longitude: DOM.valLon.textContent
      },
      isp: {
        name: DOM.valIspName.textContent,
        organization: DOM.valOrg.textContent,
        asn: DOM.valAsn.textContent
      },
      browser: {
        name: DOM.valBrowserName.textContent,
        version: DOM.valBrowserVersion.textContent,
        engine: DOM.valBrowserEngine.textContent
      },
      operatingSystem: {
        name: DOM.valOsName.textContent,
        architecture: DOM.valOsArch.textContent
      },
      device: {
        type: DOM.valDeviceType.textContent,
        touchSupport: DOM.valTouchSupport.textContent,
        cpuCores: DOM.valCpuCores.textContent,
        ramEstimate: DOM.valRamEst.textContent
      },
      screen: {
        resolution: DOM.valScreenRes.textContent,
        viewport: DOM.valViewportRes.textContent,
        pixelRatio: DOM.valPixelRatio.textContent,
        colorDepth: DOM.valColorDepth.textContent
      },
      timezone: {
        name: DOM.valTimezone.textContent,
        utcOffset: DOM.valUtcOffset.textContent
      },
      connection: {
        type: DOM.valConnType.textContent,
        effectiveType: DOM.valConnEffective.textContent,
        latencyMs: state.latency
      },
      userAgent: navigator.userAgent
    };

    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(JSON.stringify(reportData, null, 2))}`;
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', jsonString);
    downloadAnchor.setAttribute('download', `network-report-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    showToast('Network specs exported as JSON file!');
  }

  /* ==========================================================================
     7. UI ANIMATIONS & TOAST SYSTEM
     ========================================================================== */

  function createRippleEffect(e) {
    const button = e.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;

    const rect = button.getBoundingClientRect();
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${e.clientX - rect.left - radius}px`;
    circle.style.top = `${e.clientY - rect.top - radius}px`;
    circle.classList.add('ripple');

    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
      ripple.remove();
    }

    button.appendChild(circle);
  }

  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    const iconSvg = type === 'success' ? 
      `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#00f2fe" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>` :
      `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;

    toast.innerHTML = `${iconSvg} <span>${message}</span>`;
    DOM.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('toast-exit');
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 3200);
  }

  /* Helper Functions */
  function getFlagEmoji(countryCode) {
    if (!countryCode || countryCode.length !== 2) return '🌐';
    const codePoints = countryCode
      .toUpperCase()
      .split('')
      .map(char => 127397 + char.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  }

  function getLanguageDisplayName(langCode) {
    try {
      const displayNames = new Intl.DisplayNames(['en'], { type: 'language' });
      return displayNames.of(langCode) || langCode;
    } catch (e) {
      return langCode;
    }
  }

  function truncateString(str, num) {
    if (str.length <= num) return str;
    return str.slice(0, num) + '...';
  }

  function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  // Kickstart App
  init();
});
