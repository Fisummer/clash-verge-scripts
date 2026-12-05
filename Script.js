// Global Clash Verge Script: route Antigravity & Google traffic + DNS through proxy

function main(config, profileName) {
  var groups = Array.isArray(config["proxy-groups"]) ? config["proxy-groups"] : [];
  var groupNames = groups.map(function (g) {
    return g && g.name;
  }).filter(Boolean);

  var preferred = [
    "Failover us",
    "Haita Cloud",
    "🌐 海外默认出口",
    "🚀 手动切换",
    "🔰 选择节点"
  ];
  var targetGroup = null;
  for (var i = 0; i < preferred.length; i++) {
    if (groupNames.indexOf(preferred[i]) !== -1) {
      targetGroup = preferred[i];
      break;
    }
  }
  if (!targetGroup && groupNames.length > 0) {
    targetGroup = groupNames[0];
  }
  if (!targetGroup) {
    return config;
  }

  var antigravityRules = [
    "DOMAIN-SUFFIX,antigravity.google," + targetGroup,
    "DOMAIN,antigravity-unleash.goog," + targetGroup,
    "DOMAIN-SUFFIX,goog," + targetGroup,
    "DOMAIN,daily-cloudcode-pa.googleapis.com," + targetGroup,
    "DOMAIN-SUFFIX,cloudcode-pa.googleapis.com," + targetGroup,
    "DOMAIN-SUFFIX,cloudaicompanion.googleapis.com," + targetGroup,
    "DOMAIN-SUFFIX,aicode.googleapis.com," + targetGroup,
    "DOMAIN-SUFFIX,businessaicode.googleapis.com," + targetGroup,
    "DOMAIN-SUFFIX,rep.googleapis.com," + targetGroup,
    "DOMAIN-SUFFIX,googleapis.com," + targetGroup,
    "DOMAIN-SUFFIX,gstatic.com," + targetGroup,
    "DOMAIN-SUFFIX,google.com," + targetGroup,
    "DOMAIN-SUFFIX,googleusercontent.com," + targetGroup,
    "DOMAIN-SUFFIX,gvt1.com," + targetGroup,
    "DOMAIN-SUFFIX,gvt2.com," + targetGroup,
    "IP-CIDR,1.1.1.1/32," + targetGroup + ",no-resolve",
    "IP-CIDR,8.8.8.8/32," + targetGroup + ",no-resolve"
  ];

  var existingRules = Array.isArray(config.rules) ? config.rules : [];
  var filteredRules = existingRules.filter(function (r) {
    return antigravityRules.indexOf(r) === -1;
  });
  config.rules = antigravityRules.concat(filteredRules);

  if (!config.dns || typeof config.dns !== "object") {
    config.dns = {};
  }
  config.dns.enable = true;
  config.dns["respect-rules"] = true;

  if (!Array.isArray(config.dns["proxy-server-nameserver"]) || config.dns["proxy-server-nameserver"].length === 0) {
    config.dns["proxy-server-nameserver"] = ["223.5.5.5", "119.29.29.29", "114.114.114.114"];
  }

  var dohUpstreams = [
    "https://1.1.1.1/dns-query#" + targetGroup,
    "https://8.8.8.8/dns-query#" + targetGroup
  ];
  var policy = config.dns["nameserver-policy"];
  if (!policy || typeof policy !== "object") {
    policy = {};
  }
  var policyDomains = [
    "+.antigravity.google",
    "antigravity-unleash.goog",
    "+.goog",
    "+.googleapis.com",
    "+.google.com",
    "+.gstatic.com",
    "+.googleusercontent.com",
    "+.gvt1.com",
    "+.gvt2.com"
  ];
  for (var j = 0; j < policyDomains.length; j++) {
    policy[policyDomains[j]] = dohUpstreams.slice();
  }
  config.dns["nameserver-policy"] = policy;

  return config;
}
