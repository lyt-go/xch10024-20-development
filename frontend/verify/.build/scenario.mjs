var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};

// src/data/modules.ts
var MODULES = [
  {
    key: "site",
    name: "\u89C2\u5BDF\u70B9\u4F4D",
    entity: "\u89C2\u5BDF\u70B9\u4F4D",
    desc: "\u89C2\u5BDF\u70B9\u4F4D\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u70B9\u4F4D\u540D\u79F0\u4E0E\u70B9\u4F4D\u522B\u540D\u3001\u533A\u57DF\u540D\u79F0\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u70B9\u4F4D\u3002\u540C\u540D\u70B9\u7528\u70B9\u4F4D\u522B\u540D\u533A\u5206\uFF08\u5982\u5317\u5761\u4E91\u9876\u3001\u5357\u5761\u4E91\u9876\uFF09\u3002",
    fields: ["\u70B9\u4F4D\u540D\u79F0", "\u70B9\u4F4D\u522B\u540D", "\u533A\u57DF\u540D\u79F0", "\u8DEF\u5F84\u7F16\u53F7", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u70B9\u4F4D", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u70B9\u4F4D": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u89C2\u5BDF\u70B9\u4F4D\u603B\u6570", "\u5F85\u786E\u8BA4\u89C2\u5BDF\u70B9\u4F4D", "\u5DF2\u786E\u8BA4\u89C2\u5BDF\u70B9\u4F4D"]
  },
  {
    key: "route",
    name: "\u6B65\u884C\u8DEF\u7EBF",
    entity: "\u6B65\u884C\u8DEF\u7EBF",
    desc: "\u6B65\u884C\u8DEF\u7EBF\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u8D77\u59CB\u70B9\u4F4D\u4E0E\u7EC8\u6B62\u70B9\u4F4D\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u8DEF\u7EBF\u3002",
    fields: ["\u8D77\u59CB\u70B9\u4F4D", "\u7EC8\u6B62\u70B9\u4F4D", "\u8DEF\u6BB5\u957F\u5EA6", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u8DEF\u7EBF", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u8DEF\u7EBF": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u6B65\u884C\u8DEF\u7EBF\u603B\u6570", "\u5F85\u786E\u8BA4\u6B65\u884C\u8DEF\u7EBF", "\u5DF2\u786E\u8BA4\u6B65\u884C\u8DEF\u7EBF"]
  },
  {
    key: "visit",
    name: "\u5230\u8BBF\u8BB0\u5F55",
    entity: "\u5230\u8BBF\u8BB0\u5F55",
    desc: "\u5230\u8BBF\u8BB0\u5F55\uFF08\u73B0\u573A\u89C2\u5BDF\uFF09\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u5230\u8BBF\u65F6\u523B\u4E0E\u89C2\u5BDF\u4EBA\u5458\u540E\uFF0C\u6267\u884C\u767B\u8BB0\u5230\u8BBF\u3002\u5DF2\u786E\u8BA4\u7684\u89C2\u5BDF\u624D\u80FD\u5728\u884C\u7A0B\u6C47\u7F16\u4E2D\u6309\u70B9\u4F4D\u522B\u540D\u4E0E\u89C2\u5BDF\u65F6\u6BB5\u68C0\u7D22\u3001\u9009\u5165\u3002",
    fields: ["\u5230\u8BBF\u65F6\u523B", "\u89C2\u5BDF\u4EBA\u5458", "\u70B9\u4F4D\u540D\u79F0", "\u70B9\u4F4D\u522B\u540D", "\u533A\u57DF\u540D\u79F0", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u767B\u8BB0\u5230\u8BBF", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u767B\u8BB0\u5230\u8BBF": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u5230\u8BBF\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u5230\u8BBF\u8BB0\u5F55", "\u5DF2\u786E\u8BA4\u5230\u8BBF\u8BB0\u5F55"]
  },
  {
    key: "weather",
    name: "\u73B0\u573A\u6C14\u8C61",
    entity: "\u73B0\u573A\u6C14\u8C61",
    desc: "\u73B0\u573A\u6C14\u8C61\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u4E91\u91CF\u8BB0\u5F55\u4E0E\u98CE\u529B\u7B49\u7EA7\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u6C14\u8C61\u3002",
    fields: ["\u4E91\u91CF\u8BB0\u5F55", "\u98CE\u529B\u7B49\u7EA7", "\u89C2\u6D4B\u65F6\u523B", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u6C14\u8C61", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u6C14\u8C61": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u73B0\u573A\u6C14\u8C61\u603B\u6570", "\u5F85\u786E\u8BA4\u73B0\u573A\u6C14\u8C61", "\u5DF2\u786E\u8BA4\u73B0\u573A\u6C14\u8C61"]
  },
  {
    key: "surface",
    name: "\u5730\u8868\u8BB0\u5F55",
    entity: "\u5730\u8868\u8BB0\u5F55",
    desc: "\u5730\u8868\u8BB0\u5F55\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u5730\u8868\u7C7B\u578B\u4E0E\u8986\u76D6\u7A0B\u5EA6\u540E\uFF0C\u6267\u884C\u63D0\u4EA4\u8BB0\u5F55\u3002",
    fields: ["\u5730\u8868\u7C7B\u578B", "\u8986\u76D6\u7A0B\u5EA6", "\u89C2\u6D4B\u8303\u56F4", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u63D0\u4EA4\u8BB0\u5F55", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u63D0\u4EA4\u8BB0\u5F55": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u5730\u8868\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u5730\u8868\u8BB0\u5F55", "\u5DF2\u786E\u8BA4\u5730\u8868\u8BB0\u5F55"]
  },
  {
    key: "sample",
    name: "\u91C7\u6837\u6807\u8BB0",
    entity: "\u91C7\u6837\u6807\u8BB0",
    desc: "\u91C7\u6837\u6807\u8BB0\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u6837\u70B9\u7F16\u53F7\u4E0E\u91C7\u6837\u6DF1\u5EA6\u540E\uFF0C\u6267\u884C\u767B\u8BB0\u6807\u8BB0\u3002",
    fields: ["\u6837\u70B9\u7F16\u53F7", "\u91C7\u6837\u6DF1\u5EA6", "\u91C7\u6837\u65B9\u6CD5", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u767B\u8BB0\u6807\u8BB0", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u767B\u8BB0\u6807\u8BB0": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u91C7\u6837\u6807\u8BB0\u603B\u6570", "\u5F85\u786E\u8BA4\u91C7\u6837\u6807\u8BB0", "\u5DF2\u786E\u8BA4\u91C7\u6837\u6807\u8BB0"]
  },
  {
    key: "note",
    name: "\u968F\u624B\u7B14\u8BB0",
    entity: "\u968F\u624B\u7B14\u8BB0",
    desc: "\u968F\u624B\u7B14\u8BB0\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u8BB0\u5F55\u5730\u70B9\u4E0E\u89C2\u5BDF\u4E3B\u9898\u540E\uFF0C\u6267\u884C\u4FDD\u5B58\u7B14\u8BB0\u3002",
    fields: ["\u8BB0\u5F55\u5730\u70B9", "\u89C2\u5BDF\u4E3B\u9898", "\u8BB0\u5F55\u4EBA\u5458", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u4FDD\u5B58\u7B14\u8BB0", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u4FDD\u5B58\u7B14\u8BB0": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u968F\u624B\u7B14\u8BB0\u603B\u6570", "\u5F85\u786E\u8BA4\u968F\u624B\u7B14\u8BB0", "\u5DF2\u786E\u8BA4\u968F\u624B\u7B14\u8BB0"]
  },
  {
    key: "location",
    name: "\u5B9A\u4F4D\u8BB0\u5F55",
    entity: "\u5B9A\u4F4D\u8BB0\u5F55",
    desc: "\u5B9A\u4F4D\u8BB0\u5F55\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u5B9A\u4F4D\u65F6\u523B\u4E0E\u7ECF\u7EAC\u5750\u6807\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u4F4D\u7F6E\u3002",
    fields: ["\u5B9A\u4F4D\u65F6\u523B", "\u7ECF\u7EAC\u5750\u6807", "\u5B9A\u4F4D\u7CBE\u5EA6", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u4F4D\u7F6E", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u4F4D\u7F6E": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u5B9A\u4F4D\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u5B9A\u4F4D\u8BB0\u5F55", "\u5DF2\u786E\u8BA4\u5B9A\u4F4D\u8BB0\u5F55"]
  },
  {
    key: "photo",
    name: "\u7167\u7247\u7D22\u5F15",
    entity: "\u7167\u7247\u7D22\u5F15",
    desc: "\u7167\u7247\u7D22\u5F15\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u62CD\u6444\u5BF9\u8C61\u4E0E\u62CD\u6444\u65F6\u523B\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u7167\u7247\u3002",
    fields: ["\u62CD\u6444\u5BF9\u8C61", "\u62CD\u6444\u65F6\u523B", "\u6765\u6E90\u8BBE\u5907", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u7167\u7247", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u7167\u7247": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u7167\u7247\u7D22\u5F15\u603B\u6570", "\u5F85\u786E\u8BA4\u7167\u7247\u7D22\u5F15", "\u5DF2\u786E\u8BA4\u7167\u7247\u7D22\u5F15"]
  },
  {
    key: "sketch",
    name: "\u624B\u7ED8\u8349\u56FE",
    entity: "\u624B\u7ED8\u8349\u56FE",
    desc: "\u624B\u7ED8\u8349\u56FE\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u8349\u56FE\u540D\u79F0\u4E0E\u7ED8\u5236\u8303\u56F4\u540E\uFF0C\u6267\u884C\u4FDD\u5B58\u8349\u56FE\u3002",
    fields: ["\u8349\u56FE\u540D\u79F0", "\u7ED8\u5236\u8303\u56F4", "\u7ED8\u5236\u65F6\u523B", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u4FDD\u5B58\u8349\u56FE", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u4FDD\u5B58\u8349\u56FE": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u624B\u7ED8\u8349\u56FE\u603B\u6570", "\u5F85\u786E\u8BA4\u624B\u7ED8\u8349\u56FE", "\u5DF2\u786E\u8BA4\u624B\u7ED8\u8349\u56FE"]
  },
  {
    key: "species",
    name: "\u7269\u79CD\u89C2\u5BDF",
    entity: "\u7269\u79CD\u89C2\u5BDF",
    desc: "\u7269\u79CD\u89C2\u5BDF\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u7269\u79CD\u540D\u79F0\u4E0E\u4E2A\u4F53\u6570\u91CF\u540E\uFF0C\u6267\u884C\u767B\u8BB0\u89C2\u5BDF\u3002",
    fields: ["\u7269\u79CD\u540D\u79F0", "\u4E2A\u4F53\u6570\u91CF", "\u6D3B\u52A8\u8FF9\u8C61", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u767B\u8BB0\u89C2\u5BDF", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u767B\u8BB0\u89C2\u5BDF": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u7269\u79CD\u89C2\u5BDF\u603B\u6570", "\u5F85\u786E\u8BA4\u7269\u79CD\u89C2\u5BDF", "\u5DF2\u786E\u8BA4\u7269\u79CD\u89C2\u5BDF"]
  },
  {
    key: "hazard",
    name: "\u8DEF\u51B5\u5F02\u5E38",
    entity: "\u8DEF\u51B5\u5F02\u5E38",
    desc: "\u8DEF\u51B5\u5F02\u5E38\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u9053\u8DEF\u540D\u79F0\u4E0E\u901A\u884C\u72B6\u51B5\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u5F02\u5E38\u3002",
    fields: ["\u9053\u8DEF\u540D\u79F0", "\u901A\u884C\u72B6\u51B5", "\u53D1\u73B0\u65F6\u523B", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u5F02\u5E38", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u5F02\u5E38": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u8DEF\u51B5\u5F02\u5E38\u603B\u6570", "\u5F85\u786E\u8BA4\u8DEF\u51B5\u5F02\u5E38", "\u5DF2\u786E\u8BA4\u8DEF\u51B5\u5F02\u5E38"]
  },
  {
    key: "gear",
    name: "\u968F\u884C\u5668\u6750",
    entity: "\u968F\u884C\u5668\u6750",
    desc: "\u968F\u884C\u5668\u6750\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u5668\u6750\u7F16\u53F7\u4E0E\u6821\u51C6\u65F6\u523B\u540E\uFF0C\u6267\u884C\u6838\u5BF9\u5668\u6750\u3002",
    fields: ["\u5668\u6750\u7F16\u53F7", "\u6821\u51C6\u65F6\u523B", "\u7535\u91CF\u8BB0\u5F55", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u6838\u5BF9\u5668\u6750", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u6838\u5BF9\u5668\u6750": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u968F\u884C\u5668\u6750\u603B\u6570", "\u5F85\u786E\u8BA4\u968F\u884C\u5668\u6750", "\u5DF2\u786E\u8BA4\u968F\u884C\u5668\u6750"]
  },
  {
    key: "draft",
    name: "\u8349\u7A3F\u6574\u7406",
    entity: "\u8349\u7A3F\u6574\u7406",
    desc: "\u8349\u7A3F\u6574\u7406\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u8349\u7A3F\u6807\u9898\u4E0E\u4FEE\u6539\u65F6\u523B\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u6574\u7406\u3002",
    fields: ["\u8349\u7A3F\u6807\u9898", "\u4FEE\u6539\u65F6\u523B", "\u5BF9\u5E94\u70B9\u4F4D", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u6574\u7406", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u6574\u7406": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u8349\u7A3F\u6574\u7406\u603B\u6570", "\u5F85\u786E\u8BA4\u8349\u7A3F\u6574\u7406", "\u5DF2\u786E\u8BA4\u8349\u7A3F\u6574\u7406"]
  },
  {
    key: "review",
    name: "\u65E5\u5FD7\u590D\u6838",
    entity: "\u65E5\u5FD7\u590D\u6838",
    desc: "\u65E5\u5FD7\u590D\u6838\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u8BB0\u5F55\u7F16\u53F7\u4E0E\u590D\u6838\u4EBA\u5458\u540E\uFF0C\u6267\u884C\u5B8C\u6210\u590D\u6838\u3002",
    fields: ["\u8BB0\u5F55\u7F16\u53F7", "\u590D\u6838\u4EBA\u5458", "\u4FEE\u8BA2\u8BF4\u660E", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u5B8C\u6210\u590D\u6838", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u5B8C\u6210\u590D\u6838": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u65E5\u5FD7\u590D\u6838\u603B\u6570", "\u5F85\u786E\u8BA4\u65E5\u5FD7\u590D\u6838", "\u5DF2\u786E\u8BA4\u65E5\u5FD7\u590D\u6838"]
  },
  {
    key: "bundle",
    name: "\u884C\u7A0B\u6C47\u7F16",
    entity: "\u884C\u7A0B\u6C47\u7F16",
    desc: "\u884C\u7A0B\u6C47\u7F16\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u884C\u7A0B\u540D\u79F0\u4E0E\u8986\u76D6\u65E5\u671F\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u6C47\u7F16\u3002\u652F\u6301\u6309\u70B9\u4F4D\u522B\u540D\u548C\u89C2\u5BDF\u65F6\u6BB5\u7B5B\u9009\u672A\u6C47\u7F16\u89C2\u5BDF\u5E76\u52FE\u9009\u9009\u5165\uFF0C\u540C\u4E00\u89C2\u5BDF\u4E0D\u80FD\u5728\u4E24\u4EFD\u6C47\u7F16\u4E2D\u540C\u65F6\u751F\u6548\u3002",
    fields: ["\u884C\u7A0B\u540D\u79F0", "\u8986\u76D6\u65E5\u671F", "\u6C47\u7F16\u4EBA\u5458", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u6C47\u7F16", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u6C47\u7F16": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u884C\u7A0B\u6C47\u7F16\u603B\u6570", "\u5F85\u786E\u8BA4\u884C\u7A0B\u6C47\u7F16", "\u5DF2\u786E\u8BA4\u884C\u7A0B\u6C47\u7F16"]
  },
  {
    key: "exportlog",
    name: "\u4EA4\u4ED8\u8BB0\u5F55",
    entity: "\u4EA4\u4ED8\u8BB0\u5F55",
    desc: "\u4EA4\u4ED8\u8BB0\u5F55\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u5BFC\u51FA\u8303\u56F4\u4E0E\u63A5\u6536\u4EBA\u5458\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u4EA4\u4ED8\u3002",
    fields: ["\u5BFC\u51FA\u8303\u56F4", "\u63A5\u6536\u4EBA\u5458", "\u4EA4\u4ED8\u65F6\u523B", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u4EA4\u4ED8", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u4EA4\u4ED8": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u4EA4\u4ED8\u8BB0\u5F55\u603B\u6570", "\u5F85\u786E\u8BA4\u4EA4\u4ED8\u8BB0\u5F55", "\u5DF2\u786E\u8BA4\u4EA4\u4ED8\u8BB0\u5F55"]
  },
  {
    key: "shift",
    name: "\u73ED\u6B21\u4EA4\u63A5",
    entity: "\u73ED\u6B21\u4EA4\u63A5",
    desc: "\u73ED\u6B21\u4EA4\u63A5\u7531\u8D1F\u8D23\u4EBA\u6838\u5BF9\u51FA\u53D1\u4EBA\u5458\u4E0E\u63A5\u66FF\u4EBA\u5458\u540E\uFF0C\u6267\u884C\u786E\u8BA4\u4EA4\u63A5\u3002",
    fields: ["\u51FA\u53D1\u4EBA\u5458", "\u63A5\u66FF\u4EBA\u5458", "\u4EA4\u63A5\u5730\u70B9", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"],
    statuses: ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"],
    actions: ["\u786E\u8BA4\u4EA4\u63A5", "\u63D0\u4EA4\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55"],
    hold: null,
    actionTargets: { "\u786E\u8BA4\u4EA4\u63A5": "\u5DF2\u786E\u8BA4", "\u63D0\u4EA4\u786E\u8BA4": "\u5F85\u786E\u8BA4", "\u64A4\u56DE\u8BB0\u5F55": "\u5DF2\u64A4\u56DE" },
    metrics: ["\u73ED\u6B21\u4EA4\u63A5\u603B\u6570", "\u5F85\u786E\u8BA4\u73ED\u6B21\u4EA4\u63A5", "\u5DF2\u786E\u8BA4\u73ED\u6B21\u4EA4\u63A5"]
  }
];
var MODULE_BY_KEY = new Map(
  MODULES.map((item) => [item.key, item])
);
function moduleMeta(key) {
  const meta = MODULE_BY_KEY.get(key);
  if (!meta) throw new Error(`\u6CA1\u6709\u767B\u8BB0\u540D\u4E3A ${key} \u7684\u4E1A\u52A1\u6A21\u5757`);
  return meta;
}

// src/data/seed.ts
var SEED_ROWS = {
  "site": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u70B9\u4F4D\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B1",
      "\u70B9\u4F4D\u522B\u540D": "\u6837\u4F8B\u70B9\u4E00\u53F7",
      "\u533A\u57DF\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B1",
      "\u8DEF\u5F84\u7F16\u53F7": "SITE-0001",
      "\u767B\u8BB0\u7F16\u53F7": "SITE-0001",
      "\u8D1F\u8D23\u4EBA": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B1",
      "\u9644\u6CE8": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u70B9\u4F4D\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B2",
      "\u70B9\u4F4D\u522B\u540D": "\u6837\u4F8B\u70B9\u4E8C\u53F7",
      "\u533A\u57DF\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B2",
      "\u8DEF\u5F84\u7F16\u53F7": "SITE-0002",
      "\u767B\u8BB0\u7F16\u53F7": "SITE-0002",
      "\u8D1F\u8D23\u4EBA": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B2",
      "\u9644\u6CE8": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u70B9\u4F4D\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B3",
      "\u70B9\u4F4D\u522B\u540D": "\u6837\u4F8B\u70B9\u4E09\u53F7",
      "\u533A\u57DF\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B3",
      "\u8DEF\u5F84\u7F16\u53F7": "SITE-0003",
      "\u767B\u8BB0\u7F16\u53F7": "SITE-0003",
      "\u8D1F\u8D23\u4EBA": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B3",
      "\u9644\u6CE8": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B3"
    },
    {
      "id": 4,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u70B9\u4F4D\u540D\u79F0": "\u4E91\u9876",
      "\u70B9\u4F4D\u522B\u540D": "\u5317\u5761\u4E91\u9876",
      "\u533A\u57DF\u540D\u79F0": "\u5317\u5761",
      "\u8DEF\u5F84\u7F16\u53F7": "SITE-0004",
      "\u767B\u8BB0\u7F16\u53F7": "SITE-0004",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u5468\u4E94\u540C\u540D\u70B9\uFF0C\u4F4D\u4E8E\u5317\u5761"
    },
    {
      "id": 5,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u70B9\u4F4D\u540D\u79F0": "\u4E91\u9876",
      "\u70B9\u4F4D\u522B\u540D": "\u5357\u5761\u4E91\u9876",
      "\u533A\u57DF\u540D\u79F0": "\u5357\u5761",
      "\u8DEF\u5F84\u7F16\u53F7": "SITE-0005",
      "\u767B\u8BB0\u7F16\u53F7": "SITE-0005",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u5468\u4E94\u540C\u540D\u70B9\uFF0C\u4F4D\u4E8E\u5357\u5761"
    }
  ],
  "route": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u8D77\u59CB\u70B9\u4F4D": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B1",
      "\u7EC8\u6B62\u70B9\u4F4D": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B1",
      "\u8DEF\u6BB5\u957F\u5EA6": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "ROUT-0001",
      "\u8D1F\u8D23\u4EBA": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B1",
      "\u9644\u6CE8": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u8D77\u59CB\u70B9\u4F4D": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B2",
      "\u7EC8\u6B62\u70B9\u4F4D": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B2",
      "\u8DEF\u6BB5\u957F\u5EA6": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "ROUT-0002",
      "\u8D1F\u8D23\u4EBA": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B2",
      "\u9644\u6CE8": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u8D77\u59CB\u70B9\u4F4D": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B3",
      "\u7EC8\u6B62\u70B9\u4F4D": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B3",
      "\u8DEF\u6BB5\u957F\u5EA6": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "ROUT-0003",
      "\u8D1F\u8D23\u4EBA": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B3",
      "\u9644\u6CE8": "\u6B65\u884C\u8DEF\u7EBF\u6837\u4F8B3"
    }
  ],
  "visit": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u5230\u8BBF\u65F6\u523B": "2026-11-24T09:10",
      "\u89C2\u5BDF\u4EBA\u5458": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B1",
      "\u70B9\u4F4D\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B1",
      "\u70B9\u4F4D\u522B\u540D": "\u6837\u4F8B\u70B9\u4E00\u53F7",
      "\u533A\u57DF\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "VISI-0001",
      "\u8D1F\u8D23\u4EBA": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B1",
      "\u9644\u6CE8": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u5230\u8BBF\u65F6\u523B": "2026-11-25T10:20",
      "\u89C2\u5BDF\u4EBA\u5458": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B2",
      "\u70B9\u4F4D\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B2",
      "\u70B9\u4F4D\u522B\u540D": "\u6837\u4F8B\u70B9\u4E8C\u53F7",
      "\u533A\u57DF\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "VISI-0002",
      "\u8D1F\u8D23\u4EBA": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B2",
      "\u9644\u6CE8": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5230\u8BBF\u65F6\u523B": "2026-11-26T14:30",
      "\u89C2\u5BDF\u4EBA\u5458": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B3",
      "\u70B9\u4F4D\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B3",
      "\u70B9\u4F4D\u522B\u540D": "\u6837\u4F8B\u70B9\u4E09\u53F7",
      "\u533A\u57DF\u540D\u79F0": "\u89C2\u5BDF\u70B9\u4F4D\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "VISI-0003",
      "\u8D1F\u8D23\u4EBA": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B3",
      "\u9644\u6CE8": "\u5230\u8BBF\u8BB0\u5F55\u6837\u4F8B3"
    },
    {
      "id": 4,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5230\u8BBF\u65F6\u523B": "2026-11-27T08:40",
      "\u89C2\u5BDF\u4EBA\u5458": "\u7532",
      "\u70B9\u4F4D\u540D\u79F0": "\u4E91\u9876",
      "\u70B9\u4F4D\u522B\u540D": "\u5317\u5761\u4E91\u9876",
      "\u533A\u57DF\u540D\u79F0": "\u5317\u5761",
      "\u767B\u8BB0\u7F16\u53F7": "VISI-0004",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u5468\u4E94\u5317\u5761\u4E0A\u5348\u89C2\u5BDF"
    },
    {
      "id": 5,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5230\u8BBF\u65F6\u523B": "2026-11-27T15:12",
      "\u89C2\u5BDF\u4EBA\u5458": "\u7532",
      "\u70B9\u4F4D\u540D\u79F0": "\u4E91\u9876",
      "\u70B9\u4F4D\u522B\u540D": "\u5317\u5761\u4E91\u9876",
      "\u533A\u57DF\u540D\u79F0": "\u5317\u5761",
      "\u767B\u8BB0\u7F16\u53F7": "VISI-0005",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u5468\u4E94\u5317\u5761\u4E0B\u5348\u89C2\u5BDF"
    },
    {
      "id": 6,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5230\u8BBF\u65F6\u523B": "2026-11-27T09:05",
      "\u89C2\u5BDF\u4EBA\u5458": "\u4E59",
      "\u70B9\u4F4D\u540D\u79F0": "\u4E91\u9876",
      "\u70B9\u4F4D\u522B\u540D": "\u5357\u5761\u4E91\u9876",
      "\u533A\u57DF\u540D\u79F0": "\u5357\u5761",
      "\u767B\u8BB0\u7F16\u53F7": "VISI-0006",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u5468\u4E94\u5357\u5761\u4E0A\u5348\u89C2\u5BDF"
    },
    {
      "id": 7,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5230\u8BBF\u65F6\u523B": "2026-11-26T17:45",
      "\u89C2\u5BDF\u4EBA\u5458": "\u4E59",
      "\u70B9\u4F4D\u540D\u79F0": "\u4E91\u9876",
      "\u70B9\u4F4D\u522B\u540D": "\u5357\u5761\u4E91\u9876",
      "\u533A\u57DF\u540D\u79F0": "\u5357\u5761",
      "\u767B\u8BB0\u7F16\u53F7": "VISI-0007",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u5468\u56DB\u5357\u5761\u89C2\u5BDF\uFF0C\u4E0D\u5C5E\u4E8E\u5468\u4E94\u65F6\u6BB5"
    }
  ],
  "weather": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u4E91\u91CF\u8BB0\u5F55": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B1",
      "\u98CE\u529B\u7B49\u7EA7": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B1",
      "\u89C2\u6D4B\u65F6\u523B": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "WEAT-0001",
      "\u8D1F\u8D23\u4EBA": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B1",
      "\u9644\u6CE8": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u4E91\u91CF\u8BB0\u5F55": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B2",
      "\u98CE\u529B\u7B49\u7EA7": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B2",
      "\u89C2\u6D4B\u65F6\u523B": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "WEAT-0002",
      "\u8D1F\u8D23\u4EBA": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B2",
      "\u9644\u6CE8": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u4E91\u91CF\u8BB0\u5F55": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B3",
      "\u98CE\u529B\u7B49\u7EA7": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B3",
      "\u89C2\u6D4B\u65F6\u523B": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "WEAT-0003",
      "\u8D1F\u8D23\u4EBA": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B3",
      "\u9644\u6CE8": "\u73B0\u573A\u6C14\u8C61\u6837\u4F8B3"
    }
  ],
  "surface": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u5730\u8868\u7C7B\u578B": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B1",
      "\u8986\u76D6\u7A0B\u5EA6": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B1",
      "\u89C2\u6D4B\u8303\u56F4": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "SURF-0001",
      "\u8D1F\u8D23\u4EBA": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B1",
      "\u9644\u6CE8": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u5730\u8868\u7C7B\u578B": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B2",
      "\u8986\u76D6\u7A0B\u5EA6": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B2",
      "\u89C2\u6D4B\u8303\u56F4": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "SURF-0002",
      "\u8D1F\u8D23\u4EBA": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B2",
      "\u9644\u6CE8": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5730\u8868\u7C7B\u578B": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B3",
      "\u8986\u76D6\u7A0B\u5EA6": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B3",
      "\u89C2\u6D4B\u8303\u56F4": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "SURF-0003",
      "\u8D1F\u8D23\u4EBA": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B3",
      "\u9644\u6CE8": "\u5730\u8868\u8BB0\u5F55\u6837\u4F8B3"
    }
  ],
  "sample": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u6837\u70B9\u7F16\u53F7": "SAMP-0001",
      "\u91C7\u6837\u6DF1\u5EA6": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B1",
      "\u91C7\u6837\u65B9\u6CD5": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "SAMP-0001",
      "\u8D1F\u8D23\u4EBA": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B1",
      "\u9644\u6CE8": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u6837\u70B9\u7F16\u53F7": "SAMP-0002",
      "\u91C7\u6837\u6DF1\u5EA6": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B2",
      "\u91C7\u6837\u65B9\u6CD5": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "SAMP-0002",
      "\u8D1F\u8D23\u4EBA": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B2",
      "\u9644\u6CE8": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u6837\u70B9\u7F16\u53F7": "SAMP-0003",
      "\u91C7\u6837\u6DF1\u5EA6": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B3",
      "\u91C7\u6837\u65B9\u6CD5": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "SAMP-0003",
      "\u8D1F\u8D23\u4EBA": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B3",
      "\u9644\u6CE8": "\u91C7\u6837\u6807\u8BB0\u6837\u4F8B3"
    }
  ],
  "note": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u8BB0\u5F55\u5730\u70B9": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
      "\u89C2\u5BDF\u4E3B\u9898": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
      "\u8BB0\u5F55\u4EBA\u5458": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "NOTE-0001",
      "\u8D1F\u8D23\u4EBA": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1",
      "\u9644\u6CE8": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u8BB0\u5F55\u5730\u70B9": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
      "\u89C2\u5BDF\u4E3B\u9898": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
      "\u8BB0\u5F55\u4EBA\u5458": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "NOTE-0002",
      "\u8D1F\u8D23\u4EBA": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2",
      "\u9644\u6CE8": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u8BB0\u5F55\u5730\u70B9": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
      "\u89C2\u5BDF\u4E3B\u9898": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
      "\u8BB0\u5F55\u4EBA\u5458": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "NOTE-0003",
      "\u8D1F\u8D23\u4EBA": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3",
      "\u9644\u6CE8": "\u968F\u624B\u7B14\u8BB0\u6837\u4F8B3"
    }
  ],
  "location": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u5B9A\u4F4D\u65F6\u523B": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B1",
      "\u7ECF\u7EAC\u5750\u6807": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B1",
      "\u5B9A\u4F4D\u7CBE\u5EA6": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "LOCA-0001",
      "\u8D1F\u8D23\u4EBA": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B1",
      "\u9644\u6CE8": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u5B9A\u4F4D\u65F6\u523B": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B2",
      "\u7ECF\u7EAC\u5750\u6807": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B2",
      "\u5B9A\u4F4D\u7CBE\u5EA6": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "LOCA-0002",
      "\u8D1F\u8D23\u4EBA": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B2",
      "\u9644\u6CE8": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5B9A\u4F4D\u65F6\u523B": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B3",
      "\u7ECF\u7EAC\u5750\u6807": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B3",
      "\u5B9A\u4F4D\u7CBE\u5EA6": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "LOCA-0003",
      "\u8D1F\u8D23\u4EBA": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B3",
      "\u9644\u6CE8": "\u5B9A\u4F4D\u8BB0\u5F55\u6837\u4F8B3"
    }
  ],
  "photo": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u62CD\u6444\u5BF9\u8C61": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B1",
      "\u62CD\u6444\u65F6\u523B": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B1",
      "\u6765\u6E90\u8BBE\u5907": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "PHOT-0001",
      "\u8D1F\u8D23\u4EBA": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B1",
      "\u9644\u6CE8": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u62CD\u6444\u5BF9\u8C61": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B2",
      "\u62CD\u6444\u65F6\u523B": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B2",
      "\u6765\u6E90\u8BBE\u5907": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "PHOT-0002",
      "\u8D1F\u8D23\u4EBA": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B2",
      "\u9644\u6CE8": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u62CD\u6444\u5BF9\u8C61": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B3",
      "\u62CD\u6444\u65F6\u523B": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B3",
      "\u6765\u6E90\u8BBE\u5907": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "PHOT-0003",
      "\u8D1F\u8D23\u4EBA": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B3",
      "\u9644\u6CE8": "\u7167\u7247\u7D22\u5F15\u6837\u4F8B3"
    }
  ],
  "sketch": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u8349\u56FE\u540D\u79F0": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B1",
      "\u7ED8\u5236\u8303\u56F4": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B1",
      "\u7ED8\u5236\u65F6\u523B": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "SKET-0001",
      "\u8D1F\u8D23\u4EBA": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B1",
      "\u9644\u6CE8": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u8349\u56FE\u540D\u79F0": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B2",
      "\u7ED8\u5236\u8303\u56F4": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B2",
      "\u7ED8\u5236\u65F6\u523B": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "SKET-0002",
      "\u8D1F\u8D23\u4EBA": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B2",
      "\u9644\u6CE8": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u8349\u56FE\u540D\u79F0": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B3",
      "\u7ED8\u5236\u8303\u56F4": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B3",
      "\u7ED8\u5236\u65F6\u523B": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "SKET-0003",
      "\u8D1F\u8D23\u4EBA": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B3",
      "\u9644\u6CE8": "\u624B\u7ED8\u8349\u56FE\u6837\u4F8B3"
    }
  ],
  "species": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u7269\u79CD\u540D\u79F0": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B1",
      "\u4E2A\u4F53\u6570\u91CF": 10,
      "\u6D3B\u52A8\u8FF9\u8C61": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "SPEC-0001",
      "\u8D1F\u8D23\u4EBA": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B1",
      "\u9644\u6CE8": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u7269\u79CD\u540D\u79F0": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B2",
      "\u4E2A\u4F53\u6570\u91CF": 20,
      "\u6D3B\u52A8\u8FF9\u8C61": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "SPEC-0002",
      "\u8D1F\u8D23\u4EBA": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B2",
      "\u9644\u6CE8": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u7269\u79CD\u540D\u79F0": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B3",
      "\u4E2A\u4F53\u6570\u91CF": 30,
      "\u6D3B\u52A8\u8FF9\u8C61": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "SPEC-0003",
      "\u8D1F\u8D23\u4EBA": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B3",
      "\u9644\u6CE8": "\u7269\u79CD\u89C2\u5BDF\u6837\u4F8B3"
    }
  ],
  "hazard": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u9053\u8DEF\u540D\u79F0": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B1",
      "\u901A\u884C\u72B6\u51B5": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B1",
      "\u53D1\u73B0\u65F6\u523B": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "HAZA-0001",
      "\u8D1F\u8D23\u4EBA": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B1",
      "\u9644\u6CE8": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u9053\u8DEF\u540D\u79F0": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B2",
      "\u901A\u884C\u72B6\u51B5": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B2",
      "\u53D1\u73B0\u65F6\u523B": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "HAZA-0002",
      "\u8D1F\u8D23\u4EBA": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B2",
      "\u9644\u6CE8": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u9053\u8DEF\u540D\u79F0": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B3",
      "\u901A\u884C\u72B6\u51B5": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B3",
      "\u53D1\u73B0\u65F6\u523B": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "HAZA-0003",
      "\u8D1F\u8D23\u4EBA": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B3",
      "\u9644\u6CE8": "\u8DEF\u51B5\u5F02\u5E38\u6837\u4F8B3"
    }
  ],
  "gear": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u5668\u6750\u7F16\u53F7": "GEAR-0001",
      "\u6821\u51C6\u65F6\u523B": "\u968F\u884C\u5668\u6750\u6837\u4F8B1",
      "\u7535\u91CF\u8BB0\u5F55": "\u968F\u884C\u5668\u6750\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "GEAR-0001",
      "\u8D1F\u8D23\u4EBA": "\u968F\u884C\u5668\u6750\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u968F\u884C\u5668\u6750\u6837\u4F8B1",
      "\u9644\u6CE8": "\u968F\u884C\u5668\u6750\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u5668\u6750\u7F16\u53F7": "GEAR-0002",
      "\u6821\u51C6\u65F6\u523B": "\u968F\u884C\u5668\u6750\u6837\u4F8B2",
      "\u7535\u91CF\u8BB0\u5F55": "\u968F\u884C\u5668\u6750\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "GEAR-0002",
      "\u8D1F\u8D23\u4EBA": "\u968F\u884C\u5668\u6750\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u968F\u884C\u5668\u6750\u6837\u4F8B2",
      "\u9644\u6CE8": "\u968F\u884C\u5668\u6750\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5668\u6750\u7F16\u53F7": "GEAR-0003",
      "\u6821\u51C6\u65F6\u523B": "\u968F\u884C\u5668\u6750\u6837\u4F8B3",
      "\u7535\u91CF\u8BB0\u5F55": "\u968F\u884C\u5668\u6750\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "GEAR-0003",
      "\u8D1F\u8D23\u4EBA": "\u968F\u884C\u5668\u6750\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u968F\u884C\u5668\u6750\u6837\u4F8B3",
      "\u9644\u6CE8": "\u968F\u884C\u5668\u6750\u6837\u4F8B3"
    }
  ],
  "draft": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u8349\u7A3F\u6807\u9898": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B1",
      "\u4FEE\u6539\u65F6\u523B": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B1",
      "\u5BF9\u5E94\u70B9\u4F4D": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "DRAF-0001",
      "\u8D1F\u8D23\u4EBA": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B1",
      "\u9644\u6CE8": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u8349\u7A3F\u6807\u9898": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B2",
      "\u4FEE\u6539\u65F6\u523B": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B2",
      "\u5BF9\u5E94\u70B9\u4F4D": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "DRAF-0002",
      "\u8D1F\u8D23\u4EBA": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B2",
      "\u9644\u6CE8": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u8349\u7A3F\u6807\u9898": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B3",
      "\u4FEE\u6539\u65F6\u523B": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B3",
      "\u5BF9\u5E94\u70B9\u4F4D": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "DRAF-0003",
      "\u8D1F\u8D23\u4EBA": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B3",
      "\u9644\u6CE8": "\u8349\u7A3F\u6574\u7406\u6837\u4F8B3"
    }
  ],
  "review": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u8BB0\u5F55\u7F16\u53F7": "REVI-0001",
      "\u590D\u6838\u4EBA\u5458": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
      "\u4FEE\u8BA2\u8BF4\u660E": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "REVI-0001",
      "\u8D1F\u8D23\u4EBA": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1",
      "\u9644\u6CE8": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u8BB0\u5F55\u7F16\u53F7": "REVI-0002",
      "\u590D\u6838\u4EBA\u5458": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
      "\u4FEE\u8BA2\u8BF4\u660E": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "REVI-0002",
      "\u8D1F\u8D23\u4EBA": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2",
      "\u9644\u6CE8": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u8BB0\u5F55\u7F16\u53F7": "REVI-0003",
      "\u590D\u6838\u4EBA\u5458": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
      "\u4FEE\u8BA2\u8BF4\u660E": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "REVI-0003",
      "\u8D1F\u8D23\u4EBA": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3",
      "\u9644\u6CE8": "\u65E5\u5FD7\u590D\u6838\u6837\u4F8B3"
    }
  ],
  "bundle": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u884C\u7A0B\u540D\u79F0": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B1",
      "\u8986\u76D6\u65E5\u671F": "2026-09-01",
      "\u6C47\u7F16\u4EBA\u5458": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "BUND-0001",
      "\u8D1F\u8D23\u4EBA": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B1",
      "\u9644\u6CE8": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u884C\u7A0B\u540D\u79F0": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B2",
      "\u8986\u76D6\u65E5\u671F": "2026-09-02",
      "\u6C47\u7F16\u4EBA\u5458": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "BUND-0002",
      "\u8D1F\u8D23\u4EBA": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B2",
      "\u9644\u6CE8": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u884C\u7A0B\u540D\u79F0": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B3",
      "\u8986\u76D6\u65E5\u671F": "2026-09-03",
      "\u6C47\u7F16\u4EBA\u5458": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "BUND-0003",
      "\u8D1F\u8D23\u4EBA": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B3",
      "\u9644\u6CE8": "\u884C\u7A0B\u6C47\u7F16\u6837\u4F8B3"
    },
    {
      "id": 4,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u884C\u7A0B\u540D\u79F0": "\u5468\u4E94\u5317\u5761\u884C\u7A0B\uFF08\u7532\uFF09",
      "\u8986\u76D6\u65E5\u671F": "2026-11-27",
      "\u6C47\u7F16\u4EBA\u5458": "\u7532",
      "\u767B\u8BB0\u7F16\u53F7": "BUND-0004",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u7532\u8D1F\u8D23\u6C47\u7F16\u7684\u5317\u5761\u884C\u7A0B"
    },
    {
      "id": 5,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u884C\u7A0B\u540D\u79F0": "\u5468\u4E94\u5357\u5761\u884C\u7A0B\uFF08\u4E59\uFF09",
      "\u8986\u76D6\u65E5\u671F": "2026-11-27",
      "\u6C47\u7F16\u4EBA\u5458": "\u4E59",
      "\u767B\u8BB0\u7F16\u53F7": "BUND-0005",
      "\u8D1F\u8D23\u4EBA": "\u5468\u5C9A",
      "\u751F\u6548\u7248\u672C": "v1",
      "\u9644\u6CE8": "\u4E59\u8D1F\u8D23\u6C47\u7F16\u7684\u5357\u5761\u884C\u7A0B"
    }
  ],
  "exportlog": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u5BFC\u51FA\u8303\u56F4": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B1",
      "\u63A5\u6536\u4EBA\u5458": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B1",
      "\u4EA4\u4ED8\u65F6\u523B": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "EXPO-0001",
      "\u8D1F\u8D23\u4EBA": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B1",
      "\u9644\u6CE8": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u5BFC\u51FA\u8303\u56F4": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B2",
      "\u63A5\u6536\u4EBA\u5458": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B2",
      "\u4EA4\u4ED8\u65F6\u523B": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "EXPO-0002",
      "\u8D1F\u8D23\u4EBA": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B2",
      "\u9644\u6CE8": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u5BFC\u51FA\u8303\u56F4": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B3",
      "\u63A5\u6536\u4EBA\u5458": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B3",
      "\u4EA4\u4ED8\u65F6\u523B": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "EXPO-0003",
      "\u8D1F\u8D23\u4EBA": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B3",
      "\u9644\u6CE8": "\u4EA4\u4ED8\u8BB0\u5F55\u6837\u4F8B3"
    }
  ],
  "shift": [
    {
      "id": 1,
      "status": "\u8349\u7A3F",
      "pending": true,
      "abnormal": false,
      "\u51FA\u53D1\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
      "\u63A5\u66FF\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
      "\u4EA4\u63A5\u5730\u70B9": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
      "\u767B\u8BB0\u7F16\u53F7": "SHIF-0001",
      "\u8D1F\u8D23\u4EBA": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
      "\u751F\u6548\u7248\u672C": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1",
      "\u9644\u6CE8": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B1"
    },
    {
      "id": 2,
      "status": "\u5F85\u786E\u8BA4",
      "pending": true,
      "abnormal": true,
      "\u51FA\u53D1\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
      "\u63A5\u66FF\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
      "\u4EA4\u63A5\u5730\u70B9": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
      "\u767B\u8BB0\u7F16\u53F7": "SHIF-0002",
      "\u8D1F\u8D23\u4EBA": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
      "\u751F\u6548\u7248\u672C": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2",
      "\u9644\u6CE8": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B2"
    },
    {
      "id": 3,
      "status": "\u5DF2\u786E\u8BA4",
      "pending": false,
      "abnormal": false,
      "\u51FA\u53D1\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
      "\u63A5\u66FF\u4EBA\u5458": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
      "\u4EA4\u63A5\u5730\u70B9": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
      "\u767B\u8BB0\u7F16\u53F7": "SHIF-0003",
      "\u8D1F\u8D23\u4EBA": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
      "\u751F\u6548\u7248\u672C": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3",
      "\u9644\u6CE8": "\u73ED\u6B21\u4EA4\u63A5\u6837\u4F8B3"
    }
  ]
};

// src/data/seed-bundle.ts
var SEED_BUNDLE_LINKS = [];

// src/data/local-store.ts
var STORAGE_KEY = "field-notebook:entries";
var BUNDLE_LINKS_KEY = "field-notebook:bundle-links";
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
function readStorage() {
  const fallback = clone(SEED_ROWS);
  if (typeof window === "undefined" || !window.localStorage) {
    return fallback;
  }
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    return { ...fallback, ...parsed };
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
}
var cache = null;
var FIELD_DEFAULTS = {
  site: { \u70B9\u4F4D\u522B\u540D: "" },
  visit: { \u70B9\u4F4D\u522B\u540D: "", \u533A\u57DF\u540D\u79F0: "" }
};
function migrate(rows) {
  for (const [key, defaults] of Object.entries(FIELD_DEFAULTS)) {
    if (!Array.isArray(rows[key])) continue;
    rows[key] = rows[key].map((row) => {
      let changed = false;
      const next = { ...row };
      for (const [field, fallback] of Object.entries(defaults)) {
        if (next[field] === void 0) {
          next[field] = fallback;
          changed = true;
        }
      }
      return changed ? next : row;
    });
  }
  return rows;
}
function allRows() {
  if (cache === null) {
    cache = migrate(readStorage());
  }
  return cache;
}
function listRows(key) {
  return allRows()[key] ?? [];
}
function saveRows(key, rows) {
  const next = { ...allRows(), [key]: rows };
  cache = next;
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
}
function readLinks() {
  const fallback = clone(SEED_BUNDLE_LINKS);
  if (typeof window === "undefined" || !window.localStorage) {
    return fallback;
  }
  const raw = window.localStorage.getItem(BUNDLE_LINKS_KEY);
  if (!raw) {
    window.localStorage.setItem(BUNDLE_LINKS_KEY, JSON.stringify(fallback));
    return fallback;
  }
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    window.localStorage.setItem(BUNDLE_LINKS_KEY, JSON.stringify(fallback));
    return fallback;
  }
}
var linksCache = null;
function listBundleLinks() {
  if (linksCache === null) {
    linksCache = readLinks();
  }
  return linksCache;
}
function saveBundleLinks(links) {
  linksCache = links;
  if (typeof window !== "undefined" && window.localStorage) {
    window.localStorage.setItem(BUNDLE_LINKS_KEY, JSON.stringify(links));
  }
}
function resetBundleLinks() {
  const links = clone(SEED_BUNDLE_LINKS);
  saveBundleLinks(links);
  return links;
}

// src/domain/bundle.ts
var bundle_exports = {};
__export(bundle_exports, {
  ACTION_RULES: () => ACTION_RULES,
  BLOCKING_LINK_STATUSES: () => BLOCKING_LINK_STATUSES,
  BUNDLE_LINK_STATUSES: () => BUNDLE_LINK_STATUSES,
  EDITABLE_BUNDLE_STATUSES: () => EDITABLE_BUNDLE_STATUSES,
  ENTITY: () => ENTITY,
  FIELDS: () => FIELDS,
  MODULE: () => MODULE,
  NAME: () => NAME,
  OBSERVATION_MODULES: () => OBSERVATION_MODULES,
  OPERATION_TERM: () => OPERATION_TERM,
  REQUIRED_FIELDS: () => REQUIRED_FIELDS,
  STATUS_ORDER: () => STATUS_ORDER,
  actionTarget: () => actionTarget,
  aliasMatched: () => aliasMatched,
  completeRemoval: () => completeRemoval,
  confirmBundleLinks: () => confirmBundleLinks,
  domainSnapshot: () => domainSnapshot,
  isBlocking: () => isBlocking,
  linksOfBundle: () => linksOfBundle,
  nowStamp: () => nowStamp,
  pendingRemovals: () => pendingRemovals,
  registerRemoval: () => registerRemoval,
  releaseLinksForWithdrawnBundle: () => releaseLinksForWithdrawnBundle,
  searchUncompiled: () => searchUncompiled,
  selectObservation: () => selectObservation,
  traceObservation: () => traceObservation,
  unselectObservation: () => unselectObservation,
  validate: () => validate,
  withinPeriod: () => withinPeriod
});

// src/data/types.ts
var BUNDLE_LINK_STATUSES = [
  "\u6682\u9009",
  "\u5DF2\u91C7\u7528",
  "\u51B2\u7A81\u5931\u6548",
  "\u64A4\u4E0B\u529E\u7406\u4E2D",
  "\u5DF2\u64A4\u4E0B"
];

// src/domain/bundle.ts
var MODULE = "bundle";
var ENTITY = "\u884C\u7A0B\u6C47\u7F16";
var NAME = "\u884C\u7A0B\u6C47\u7F16";
var OPERATION_TERM = "\u786E\u8BA4\u6C47\u7F16";
var FIELDS = ["\u884C\u7A0B\u540D\u79F0", "\u8986\u76D6\u65E5\u671F", "\u6C47\u7F16\u4EBA\u5458", "\u767B\u8BB0\u7F16\u53F7", "\u8D1F\u8D23\u4EBA", "\u751F\u6548\u7248\u672C", "\u9644\u6CE8"];
var REQUIRED_FIELDS = ["\u884C\u7A0B\u540D\u79F0", "\u8986\u76D6\u65E5\u671F", "\u6C47\u7F16\u4EBA\u5458"];
var STATUS_ORDER = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4", "\u5DF2\u786E\u8BA4", "\u5DF2\u64A4\u56DE"];
var ACTION_RULES = { \u786E\u8BA4\u6C47\u7F16: "\u5DF2\u786E\u8BA4", \u63D0\u4EA4\u786E\u8BA4: "\u5F85\u786E\u8BA4", \u64A4\u56DE\u8BB0\u5F55: "\u5DF2\u64A4\u56DE" };
var OBSERVATION_MODULES = ["visit"];
var BLOCKING_LINK_STATUSES = ["\u5DF2\u91C7\u7528", "\u64A4\u4E0B\u529E\u7406\u4E2D"];
var EDITABLE_BUNDLE_STATUSES = ["\u8349\u7A3F", "\u5F85\u786E\u8BA4"];
function validate(values) {
  return REQUIRED_FIELDS.filter((field) => !values[field]?.trim());
}
function actionTarget(action) {
  return ACTION_RULES[action];
}
function domainSnapshot(rows) {
  return {
    module: MODULE,
    entity: ENTITY,
    artifact: `${ENTITY}\u72B6\u6001\u8BB0\u5F55`,
    count: rows.length,
    abnormal: rows.filter((row) => row.abnormal).length,
    byStatus: Object.fromEntries(
      STATUS_ORDER.map((status) => [status, rows.filter((row) => row.status === status).length])
    )
  };
}
function nowStamp() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function nextLinkId(links) {
  return links.reduce((max, link) => Math.max(max, Number(link.id) || 0), 0) + 1;
}
function text(row, field) {
  return String(row[field] ?? "").trim();
}
function timeKey(value) {
  const digits = value.replace(/[^0-9]/g, "");
  return digits.length >= 8 ? digits.padEnd(14, "0").slice(0, 14) : value;
}
function normalizeEnd(end) {
  const trimmed = end.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return `${trimmed}T23:59:59`;
  }
  return trimmed;
}
function withinPeriod(moment, start, end) {
  const key = timeKey(moment);
  const s = start.trim() ? timeKey(start.trim()) : "";
  const e = end.trim() ? timeKey(normalizeEnd(end)) : "";
  if (s && key < s) return false;
  if (e && key > e) return false;
  return true;
}
function aliasMatched(row, alias, siteRows) {
  const keyword = alias.trim();
  if (!keyword) return true;
  const ownAlias = text(row, "\u70B9\u4F4D\u522B\u540D");
  const ownName = text(row, "\u70B9\u4F4D\u540D\u79F0");
  if (ownAlias.includes(keyword) || ownName.includes(keyword)) return true;
  const siteHit = siteRows.find((site) => {
    const siteAlias = text(site, "\u70B9\u4F4D\u522B\u540D");
    const siteName = text(site, "\u70B9\u4F4D\u540D\u79F0");
    return siteAlias.includes(keyword) || siteName.includes(keyword);
  });
  if (!siteHit) return false;
  const region = text(siteHit, "\u533A\u57DF\u540D\u79F0");
  return !region || text(row, "\u533A\u57DF\u540D\u79F0") === region;
}
function snapshotOf(row) {
  return {
    \u70B9\u4F4D\u540D\u79F0: text(row, "\u70B9\u4F4D\u540D\u79F0"),
    \u70B9\u4F4D\u522B\u540D: text(row, "\u70B9\u4F4D\u522B\u540D"),
    \u533A\u57DF\u540D\u79F0: text(row, "\u533A\u57DF\u540D\u79F0"),
    \u89C2\u5BDF\u65F6\u523B: text(row, "\u5230\u8BBF\u65F6\u523B"),
    \u89C2\u5BDF\u4EBA\u5458: text(row, "\u89C2\u5BDF\u4EBA\u5458")
  };
}
function findLinks(links, module, id) {
  return links.filter((link) => link.observationModule === module && link.observationId === id);
}
function bundleNameOf(bundles2, bundleId) {
  const bundle = bundles2.find((item) => Number(item.id) === bundleId);
  return bundle ? text(bundle, "\u884C\u7A0B\u540D\u79F0") : `\u6C47\u7F16#${bundleId}`;
}
function pushEvent(link, action, operator, detail, at = nowStamp()) {
  const event = { at, action, operator, detail };
  link.events.push(event);
  link.updatedAt = at;
}
function searchUncompiled(query, context) {
  const { links, bundles: bundles2, rowsByModule: rowsByModule2, sites, currentBundleId } = context;
  const result = [];
  for (const moduleName of OBSERVATION_MODULES) {
    const rows = rowsByModule2[moduleName] ?? [];
    for (const row of rows) {
      if (row.status !== "\u5DF2\u786E\u8BA4") continue;
      const moment = text(row, "\u5230\u8BBF\u65F6\u523B");
      if (!withinPeriod(moment, query.start, query.end)) continue;
      if (!aliasMatched(row, query.alias, sites)) continue;
      const related = findLinks(links, moduleName, Number(row.id));
      const blocker = related.find((link) => isBlocking(link.status));
      const base = {
        module: moduleName,
        id: Number(row.id),
        \u70B9\u4F4D\u540D\u79F0: text(row, "\u70B9\u4F4D\u540D\u79F0"),
        \u70B9\u4F4D\u522B\u540D: text(row, "\u70B9\u4F4D\u522B\u540D"),
        \u533A\u57DF\u540D\u79F0: text(row, "\u533A\u57DF\u540D\u79F0"),
        \u89C2\u5BDF\u65F6\u523B: moment,
        \u89C2\u5BDF\u4EBA\u5458: text(row, "\u89C2\u5BDF\u4EBA\u5458")
      };
      if (blocker) {
        const bundleName = bundleNameOf(bundles2, blocker.bundleId);
        if (blocker.status === "\u64A4\u4E0B\u529E\u7406\u4E2D") {
          result.push({
            ...base,
            status: "\u64A4\u4E0B\u529E\u7406\u4E2D",
            linkId: blocker.id,
            bundleId: blocker.bundleId,
            bundleName,
            hint: `\u300C${bundleName}\u300D\u5DF2\u767B\u8BB0\u64A4\u4E0B\u4F46\u5C1A\u672A\u529E\u5B8C\uFF0C\u5B8C\u6210\u64A4\u4E0B\u540E\u624D\u53EF\u91CD\u65B0\u9009\u5165`
          });
        } else {
          result.push({
            ...base,
            status: "\u5DF2\u88AB\u6709\u6548\u6C47\u7F16",
            linkId: blocker.id,
            bundleId: blocker.bundleId,
            bundleName,
            hint: `\u5DF2\u5728\u300C${bundleName}\u300D\u4E2D\u751F\u6548\uFF0C\u9700\u5BF9\u65B9\u5148\u5B8C\u6210\u64A4\u4E0B\u624D\u53EF\u91CD\u65B0\u9009\u5165`
          });
        }
        continue;
      }
      const minePending = related.find((link) => link.status === "\u6682\u9009" && link.bundleId === currentBundleId);
      const otherPending = related.find((link) => link.status === "\u6682\u9009" && link.bundleId !== currentBundleId);
      const pending = minePending ?? otherPending;
      if (pending) {
        const bundleName = bundleNameOf(bundles2, pending.bundleId);
        if (minePending && otherPending) {
          result.push({
            ...base,
            status: "\u591A\u65B9\u6682\u9009",
            linkId: minePending.id,
            bundleId: minePending.bundleId,
            bundleName,
            hint: `\u672C\u884C\u7A0B\u4E0E\u300C${bundleNameOf(bundles2, otherPending.bundleId)}\u300D\u5747\u5DF2\u6682\u9009\uFF1B\u5BF9\u65B9\u82E5\u7387\u5148\u786E\u8BA4\uFF0C\u672C\u884C\u7A0B\u8BE5\u6761\u5C06\u51B2\u7A81\u5931\u6548`
          });
        } else if (minePending) {
          result.push({
            ...base,
            status: "\u672C\u884C\u7A0B\u6682\u9009",
            linkId: minePending.id,
            bundleId: minePending.bundleId,
            bundleName,
            hint: "\u5DF2\u5728\u672C\u884C\u7A0B\u6682\u9009\uFF0C\u786E\u8BA4\u6C47\u7F16\u540E\u751F\u6548"
          });
        } else {
          result.push({
            ...base,
            status: "\u5176\u4ED6\u884C\u7A0B\u6682\u9009",
            linkId: otherPending.id,
            bundleId: otherPending.bundleId,
            bundleName: bundleNameOf(bundles2, otherPending.bundleId),
            hint: `\u5DF2\u88AB\u300C${bundleNameOf(bundles2, otherPending.bundleId)}\u300D\u6682\u9009\uFF0C\u5BF9\u65B9\u786E\u8BA4\u540E\u672C\u884C\u7A0B\u5C06\u65E0\u6CD5\u91C7\u7528`
          });
        }
        continue;
      }
      const lastRemoved = related.filter((link) => link.status === "\u5DF2\u64A4\u4E0B").sort((a, b) => (a.removalClosedAt ?? "") < (b.removalClosedAt ?? "") ? 1 : -1)[0];
      if (lastRemoved) {
        const bundleName = bundleNameOf(bundles2, lastRemoved.bundleId);
        result.push({
          ...base,
          status: "\u53EF\u6C47\u7F16",
          linkId: lastRemoved.id,
          bundleId: lastRemoved.bundleId,
          bundleName,
          hint: `\u5DF2\u4ECE\u300C${bundleName}\u300D\u64A4\u4E0B\uFF0C\u53EF\u91CD\u65B0\u9009\u5165\uFF1B\u9009\u5165\u540E\u4FDD\u7559\u8F6C\u51FA\u4F9D\u636E`
        });
      } else {
        result.push({ ...base, status: "\u53EF\u6C47\u7F16", hint: "\u672A\u6C47\u7F16\uFF0C\u53EF\u52FE\u9009\u9009\u5165\u5F53\u524D\u884C\u7A0B" });
      }
    }
  }
  return result.sort((a, b) => timeKey(a.\u89C2\u5BDF\u65F6\u523B) < timeKey(b.\u89C2\u5BDF\u65F6\u523B) ? -1 : 1);
}
function editableBundle(bundles2, bundleId) {
  const bundle = bundles2.find((item) => Number(item.id) === bundleId);
  if (!bundle) return void 0;
  return EDITABLE_BUNDLE_STATUSES.includes(bundle.status) ? bundle : void 0;
}
function selectObservation(links, bundles2, rowsByModule2, params) {
  const { bundleId, module, observationId, operator } = params;
  const bundle = editableBundle(bundles2, bundleId);
  if (!bundle) {
    return { ok: false, message: "\u53EA\u6709\u8349\u7A3F\u6216\u5F85\u786E\u8BA4\u72B6\u6001\u7684\u884C\u7A0B\u624D\u80FD\u9009\u5165\u89C2\u5BDF" };
  }
  const row = (rowsByModule2[module] ?? []).find((item) => Number(item.id) === observationId);
  if (!row) {
    return { ok: false, message: `\u6CA1\u6709\u627E\u5230\u7F16\u53F7\u4E3A ${observationId} \u7684\u73B0\u573A\u89C2\u5BDF` };
  }
  if (row.status !== "\u5DF2\u786E\u8BA4") {
    return { ok: false, message: "\u53EA\u6709\u5DF2\u786E\u8BA4\u7684\u73B0\u573A\u89C2\u5BDF\u624D\u80FD\u6C47\u7F16\u8FDB\u884C\u7A0B" };
  }
  const existing = findLinks(links, module, observationId);
  const active = existing.find((link2) => isBlocking(link2.status));
  if (active?.status === "\u5DF2\u91C7\u7528") {
    return {
      ok: false,
      message: `\u8BE5\u89C2\u5BDF\u5DF2\u5728\u300C${bundleNameOf(bundles2, active.bundleId)}\u300D\u4E2D\u751F\u6548\uFF0C\u4E0D\u80FD\u91CD\u590D\u8BA1\u5165\u672C\u884C\u7A0B`
    };
  }
  if (active?.status === "\u64A4\u4E0B\u529E\u7406\u4E2D") {
    return {
      ok: false,
      message: `\u8BE5\u89C2\u5BDF\u5728\u300C${bundleNameOf(bundles2, active.bundleId)}\u300D\u7684\u64A4\u4E0B\u5C1A\u672A\u529E\u5B8C\uFF0C\u6682\u4E0D\u80FD\u9009\u5165`
    };
  }
  if (existing.some((link2) => link2.status === "\u6682\u9009" && link2.bundleId === bundleId)) {
    return { ok: false, message: "\u8BE5\u89C2\u5BDF\u5DF2\u5728\u672C\u884C\u7A0B\u6682\u9009\uFF0C\u65E0\u9700\u91CD\u590D\u9009\u5165" };
  }
  const stamp = nowStamp();
  const priorRemoved = existing.filter((link2) => link2.status === "\u5DF2\u64A4\u4E0B").sort((a, b) => (a.removalClosedAt ?? "") < (b.removalClosedAt ?? "") ? 1 : -1)[0];
  const transferredFrom = priorRemoved ? {
    bundleId: priorRemoved.bundleId,
    linkId: priorRemoved.id,
    removedAt: priorRemoved.removalClosedAt ?? priorRemoved.updatedAt,
    reason: priorRemoved.removalReason ?? ""
  } : void 0;
  const link = {
    id: nextLinkId(links),
    observationModule: module,
    observationId,
    bundleId,
    status: "\u6682\u9009",
    observationSnapshot: snapshotOf(row),
    transferredFrom,
    events: [],
    createdAt: stamp,
    updatedAt: stamp
  };
  const detail = transferredFrom ? `\u9009\u5165\u300C${text(bundle, "\u884C\u7A0B\u540D\u79F0")}\u300D\uFF1B\u7531\u6C47\u7F16#${transferredFrom.bundleId} \u64A4\u4E0B\u540E\u8F6C\u5165\uFF0C\u64A4\u4E0B\u539F\u56E0\uFF1A${transferredFrom.reason || "\u672A\u586B\u5199"}` : `\u9009\u5165\u300C${text(bundle, "\u884C\u7A0B\u540D\u79F0")}\u300D\uFF08\u6682\u9009\uFF0C\u5F85\u884C\u7A0B\u786E\u8BA4\u540E\u751F\u6548\uFF09`;
  pushEvent(link, "\u9009\u5165", operator, detail, stamp);
  links.push(link);
  return { ok: true, message: "\u5DF2\u9009\u5165\u5F53\u524D\u884C\u7A0B\uFF0C\u786E\u8BA4\u6C47\u7F16\u540E\u751F\u6548", link };
}
function unselectObservation(links, bundles2, params) {
  const { bundleId, linkId, operator } = params;
  if (!editableBundle(bundles2, bundleId)) {
    return { ok: false, message: "\u53EA\u6709\u8349\u7A3F\u6216\u5F85\u786E\u8BA4\u72B6\u6001\u7684\u884C\u7A0B\u624D\u80FD\u9000\u9009\u89C2\u5BDF" };
  }
  const index = links.findIndex((link2) => link2.id === linkId);
  const link = links[index];
  if (!link) return { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9009\u5165\u8BB0\u5F55" };
  if (link.bundleId !== bundleId || link.status !== "\u6682\u9009") {
    return { ok: false, message: "\u53EA\u80FD\u9000\u9009\u672C\u884C\u7A0B\u5185\u5C1A\u672A\u751F\u6548\u7684\u6682\u9009\u89C2\u5BDF" };
  }
  const bundle = bundles2.find((item) => Number(item.id) === bundleId);
  links.splice(index, 1);
  return {
    ok: true,
    message: `\u5DF2\u4ECE\u300C${bundle ? text(bundle, "\u884C\u7A0B\u540D\u79F0") : bundleId}\u300D\u9000\u9009\u8BE5\u89C2\u5BDF`
  };
}
function confirmBundleLinks(links, bundles2, params) {
  const { bundleId, operator } = params;
  const bundle = bundles2.find((item) => Number(item.id) === bundleId);
  const bundleLabel = bundle ? text(bundle, "\u884C\u7A0B\u540D\u79F0") : `\u6C47\u7F16#${bundleId}`;
  const mine = links.filter((link) => link.bundleId === bundleId && link.status === "\u6682\u9009");
  const adopted = [];
  const conflicts = [];
  for (const link of mine) {
    const blocker = links.find(
      (other) => other.id !== link.id && other.observationModule === link.observationModule && other.observationId === link.observationId && (other.status === "\u5DF2\u91C7\u7528" || other.status === "\u64A4\u4E0B\u529E\u7406\u4E2D")
    );
    if (blocker) {
      link.status = "\u51B2\u7A81\u5931\u6548";
      link.conflictWith = { bundleId: blocker.bundleId, linkId: blocker.id };
      const reason = blocker.status === "\u64A4\u4E0B\u529E\u7406\u4E2D" ? `\u540C\u4E00\u89C2\u5BDF\u5728\u300C${bundleNameOf(bundles2, blocker.bundleId)}\u300D\uFF08\u9009\u5165\u8BB0\u5F55#${blocker.id}\uFF09\u7684\u64A4\u4E0B\u5C1A\u672A\u529E\u5B8C\uFF0C\u672C\u884C\u7A0B\u6682\u4E0D\u80FD\u8BA1\u5165\uFF0C\u5F85\u64A4\u4E0B\u5B8C\u6210\u540E\u53EF\u91CD\u65B0\u9009\u5165` : `\u540C\u4E00\u89C2\u5BDF\u5DF2\u5728\u300C${bundleNameOf(bundles2, blocker.bundleId)}\u300D\uFF08\u9009\u5165\u8BB0\u5F55#${blocker.id}\uFF09\u7387\u5148\u786E\u8BA4\u751F\u6548\uFF0C\u672C\u884C\u7A0B\u4E0D\u8BA1\u5165`;
      pushEvent(link, "\u9009\u5165\u51B2\u7A81", operator, reason);
      conflicts.push(link);
    } else {
      if (!link.transferredFrom) {
        const priorRemoved = links.filter(
          (other) => other.id !== link.id && other.observationModule === link.observationModule && other.observationId === link.observationId && other.status === "\u5DF2\u64A4\u4E0B"
        ).sort((a, b) => (a.removalClosedAt ?? "") < (b.removalClosedAt ?? "") ? 1 : -1)[0];
        if (priorRemoved) {
          link.transferredFrom = {
            bundleId: priorRemoved.bundleId,
            linkId: priorRemoved.id,
            removedAt: priorRemoved.removalClosedAt ?? priorRemoved.updatedAt,
            reason: priorRemoved.removalReason ?? ""
          };
          pushEvent(
            link,
            "\u8F6C\u5165\u4F9D\u636E",
            operator,
            `\u8BE5\u89C2\u5BDF\u66FE\u5728\u6C47\u7F16#${priorRemoved.bundleId} \u751F\u6548\u540E\u64A4\u4E0B\uFF08\u539F\u56E0\uFF1A${priorRemoved.removalReason || "\u672A\u586B\u5199"}\uFF09\uFF0C\u64A4\u4E0B\u5B8C\u6210\u540E\u8F6C\u5165\u672C\u884C\u7A0B`
          );
        }
      }
      link.status = "\u5DF2\u91C7\u7528";
      pushEvent(link, "\u786E\u8BA4\u91C7\u7528", operator, `\u968F\u300C${bundleLabel}\u300D\u786E\u8BA4\u6C47\u7F16\u751F\u6548`);
      adopted.push(link);
    }
  }
  return { adopted, conflicts };
}
function registerRemoval(links, params) {
  const { linkId, operator, reason } = params;
  const link = links.find((item) => item.id === linkId);
  if (!link) return { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9009\u5165\u8BB0\u5F55" };
  if (link.status !== "\u5DF2\u91C7\u7528") {
    return { ok: false, message: "\u53EA\u6709\u5DF2\u751F\u6548\u7684\u9009\u5165\u8BB0\u5F55\u624D\u80FD\u767B\u8BB0\u64A4\u4E0B" };
  }
  if (!reason.trim()) {
    return { ok: false, message: "\u64A4\u4E0B\u5FC5\u987B\u586B\u5199\u64A4\u4E0B\u539F\u56E0\uFF0C\u7559\u75D5\u540E\u624D\u80FD\u7EE7\u7EED\u529E\u7406" };
  }
  const stamp = nowStamp();
  link.status = "\u64A4\u4E0B\u529E\u7406\u4E2D";
  link.removalReason = reason.trim();
  link.removalOperator = operator;
  link.removalOpenedAt = stamp;
  link.removalClosedAt = void 0;
  pushEvent(link, "\u767B\u8BB0\u64A4\u4E0B", operator, `\u8D1F\u8D23\u4EBA\u767B\u8BB0\u64A4\u4E0B\uFF0C\u539F\u56E0\uFF1A${reason.trim()}\uFF1B\u89C2\u5BDF\u6682\u4E0D\u53EF\u9009\uFF0C\u5F85\u5B8C\u6210\u64A4\u4E0B`, stamp);
  return { ok: true, message: "\u64A4\u4E0B\u4E8B\u9879\u5DF2\u767B\u8BB0\uFF0C\u5B8C\u6210\u64A4\u4E0B\u540E\u89C2\u5BDF\u624D\u4F1A\u56DE\u5230\u672A\u6C47\u7F16\u6C60", link };
}
function completeRemoval(links, params) {
  const { linkId, operator } = params;
  const link = links.find((item) => item.id === linkId);
  if (!link) return { ok: false, message: "\u6CA1\u6709\u627E\u5230\u8FD9\u6761\u9009\u5165\u8BB0\u5F55" };
  if (link.status !== "\u64A4\u4E0B\u529E\u7406\u4E2D") {
    return { ok: false, message: "\u8BE5\u8BB0\u5F55\u6CA1\u6709\u5F85\u529E\u5B8C\u7684\u64A4\u4E0B\u4E8B\u9879" };
  }
  const stamp = nowStamp();
  link.status = "\u5DF2\u64A4\u4E0B";
  link.removalClosedAt = stamp;
  pushEvent(
    link,
    "\u5B8C\u6210\u64A4\u4E0B",
    operator,
    `\u64A4\u4E0B\u529E\u7406\u5B8C\u6210\uFF0C\u89C2\u5BDF\u56DE\u5230\u672A\u6C47\u7F16\u6C60\uFF0C\u53EF\u88AB\u5176\u4ED6\u884C\u7A0B\u91CD\u65B0\u9009\u5165`,
    stamp
  );
  return { ok: true, message: "\u64A4\u4E0B\u5DF2\u5B8C\u6210\uFF0C\u8BE5\u89C2\u5BDF\u91CD\u65B0\u51FA\u73B0\u5728\u672A\u6C47\u7F16\u641C\u7D22\u4E2D", link };
}
function releaseLinksForWithdrawnBundle(links, params) {
  const stamp = nowStamp();
  const released = [];
  for (const link of links) {
    if (link.bundleId !== params.bundleId) continue;
    if (link.status === "\u5DF2\u91C7\u7528") {
      link.status = "\u5DF2\u64A4\u4E0B";
      link.removalReason = link.removalReason ?? "\u6240\u5C5E\u884C\u7A0B\u6C47\u7F16\u88AB\u6574\u4F53\u64A4\u56DE";
      link.removalOperator = params.operator;
      link.removalClosedAt = stamp;
      pushEvent(link, "\u968F\u884C\u7A0B\u64A4\u56DE", params.operator, "\u6240\u5C5E\u884C\u7A0B\u88AB\u64A4\u56DE\uFF0C\u9009\u5165\u5173\u7CFB\u540C\u6B65\u64A4\u4E0B", stamp);
      released.push(link);
    } else if (link.status === "\u6682\u9009") {
      link.status = "\u51B2\u7A81\u5931\u6548";
      pushEvent(link, "\u968F\u884C\u7A0B\u64A4\u56DE", params.operator, "\u6240\u5C5E\u884C\u7A0B\u88AB\u64A4\u56DE\uFF0C\u6682\u9009\u5173\u7CFB\u4F5C\u5E9F", stamp);
    }
  }
  return released;
}
function linksOfBundle(links, bundleId) {
  return links.filter((link) => link.bundleId === bundleId).sort((a, b) => timeKey(a.observationSnapshot.\u89C2\u5BDF\u65F6\u523B) < timeKey(b.observationSnapshot.\u89C2\u5BDF\u65F6\u523B) ? -1 : 1);
}
function pendingRemovals(links) {
  return links.filter((link) => link.status === "\u64A4\u4E0B\u529E\u7406\u4E2D");
}
function traceObservation(links, module, observationId) {
  return links.filter((link) => link.observationModule === module && link.observationId === observationId).sort((a, b) => a.createdAt < b.createdAt ? -1 : 1);
}
function isBlocking(status) {
  return BLOCKING_LINK_STATUSES.includes(status);
}

// src/api/bundle-service.ts
function bundles() {
  return listRows(MODULE);
}
function saveBundles(rows) {
  saveRows(MODULE, rows);
}
function rowsByModule() {
  return Object.fromEntries(
    OBSERVATION_MODULES.map((key) => [key, listRows(key)])
  );
}
function searchUncompiledObservations(bundleId, query) {
  return searchUncompiled(query, {
    links: listBundleLinks(),
    bundles: bundles(),
    rowsByModule: rowsByModule(),
    sites: listRows("site"),
    currentBundleId: bundleId
  });
}
function selectObservation2(params) {
  const links = listBundleLinks();
  const result = selectObservation(links, bundles(), rowsByModule(), params);
  if (result.ok) saveBundleLinks(links);
  return { ok: result.ok, message: result.message };
}
function unselectObservation2(params) {
  const links = listBundleLinks();
  const result = unselectObservation(links, bundles(), params);
  if (result.ok) saveBundleLinks(links);
  return { ok: result.ok, message: result.message };
}
function confirmBundle(bundleId, operator) {
  const meta = moduleMeta(MODULE);
  const rows = bundles();
  const index = rows.findIndex((row) => Number(row.id) === bundleId);
  if (index < 0) {
    return { ok: false, message: `\u6CA1\u6709\u627E\u5230\u7F16\u53F7\u4E3A ${bundleId} \u7684${meta.entity}`, adopted: 0, conflicts: 0 };
  }
  const links = listBundleLinks();
  const outcome = confirmBundleLinks(links, rows, { bundleId, operator });
  rows[index] = {
    ...rows[index],
    status: "\u5DF2\u786E\u8BA4",
    pending: false,
    abnormal: false
  };
  saveBundles(rows);
  saveBundleLinks(links);
  const conflictNote = outcome.conflicts.length ? `\uFF1B${outcome.conflicts.length} \u6761\u56E0\u5DF2\u88AB\u5176\u4ED6\u884C\u7A0B\u7387\u5148\u91C7\u7528\u800C\u51B2\u7A81\u5931\u6548\uFF0C\u672A\u8BA1\u5165\u672C\u6C47\u7F16` : "";
  return {
    ok: true,
    adopted: outcome.adopted.length,
    conflicts: outcome.conflicts.length,
    message: `\u884C\u7A0B\u5DF2\u786E\u8BA4\uFF0C${outcome.adopted.length} \u6761\u73B0\u573A\u89C2\u5BDF\u5728\u672C\u6C47\u7F16\u751F\u6548${conflictNote}`
  };
}
function registerRemoval2(params) {
  const links = listBundleLinks();
  const result = registerRemoval(links, params);
  if (result.ok) saveBundleLinks(links);
  return { ok: result.ok, message: result.message };
}
function completeRemoval2(params) {
  const links = listBundleLinks();
  const result = completeRemoval(links, params);
  if (result.ok) saveBundleLinks(links);
  return { ok: result.ok, message: result.message };
}
function withdrawBundle(bundleId, operator) {
  const rows = bundles();
  const index = rows.findIndex((row) => Number(row.id) === bundleId);
  if (index < 0) {
    return { ok: false, message: `\u6CA1\u6709\u627E\u5230\u7F16\u53F7\u4E3A ${bundleId} \u7684\u884C\u7A0B\u6C47\u7F16` };
  }
  const links = listBundleLinks();
  releaseLinksForWithdrawnBundle(links, { bundleId, operator });
  rows[index] = { ...rows[index], status: "\u5DF2\u64A4\u56DE", pending: false, abnormal: true };
  saveBundles(rows);
  saveBundleLinks(links);
  return { ok: true, message: "\u884C\u7A0B\u5DF2\u64A4\u56DE\uFF0C\u5176\u4E0B\u751F\u6548\u7684\u73B0\u573A\u89C2\u5BDF\u5DF2\u91CA\u653E\u56DE\u672A\u6C47\u7F16\u6C60" };
}
function linksForBundle(bundleId) {
  return linksOfBundle(listBundleLinks(), bundleId);
}
function listPendingRemovals() {
  return pendingRemovals(listBundleLinks());
}
function traceObservation2(module, observationId) {
  return traceObservation(listBundleLinks(), module, observationId);
}

// verify/scenario.ts
var failures = 0;
function check(name, cond, detail = "") {
  if (cond) {
    console.log(`  \u2713 ${name}`);
  } else {
    failures += 1;
    console.error(`  \u2717 ${name}${detail ? ` \u2014\u2014 ${detail}` : ""}`);
  }
}
function ids(items) {
  return items.map((item) => item.id);
}
var FRIDAY_START = "2026-11-27T00:00";
var FRIDAY_END_DATE_ONLY = "2026-11-27";
var JIA = 4;
var YI = 5;
var V_NORTH_AM = 4;
var V_NORTH_PM = 5;
var V_SOUTH_AM = 6;
function reset() {
  resetBundleLinks();
}
function reopenBundles(ids2) {
  const current = listRows("bundle");
  saveRows(
    "bundle",
    current.map(
      (row) => ids2.includes(Number(row.id)) ? { ...row, status: "\u8349\u7A3F", pending: true, abnormal: false } : row
    )
  );
}
console.log("\n=== \u573A\u666F\u4E00\uFF1A\u5317\u5761\u522B\u540D\u7B5B\u9009\u53EA\u547D\u4E2D\u5317\u5761\u4E14\u5C5E\u4E8E\u5F53\u5929\u7684\u89C2\u5BDF ===");
reset();
var north = searchUncompiledObservations(JIA, {
  alias: "\u5317\u5761",
  start: FRIDAY_START,
  end: FRIDAY_END_DATE_ONLY
});
check("\u5317\u5761\u522B\u540D + \u5468\u4E94\u65F6\u6BB5\u53EA\u8FD4\u56DE\u5317\u5761\u4E24\u6761\u89C2\u5BDF", JSON.stringify(ids(north)) === JSON.stringify([4, 5]), JSON.stringify(ids(north)));
check("\u7ED3\u679C\u5747\u4E3A\u53EF\u6C47\u7F16\u72B6\u6001", north.every((item) => item.status === "\u53EF\u6C47\u7F16"));
check("\u4E0B\u5348 15:12 \u7684\u89C2\u5BDF\u5728\u300C\u53EA\u586B\u7ED3\u675F\u65E5\u671F\u300D\u65F6\u4ECD\u88AB\u547D\u4E2D", ids(north).includes(V_NORTH_PM));
var south = searchUncompiledObservations(YI, {
  alias: "\u5357\u5761",
  start: FRIDAY_START,
  end: FRIDAY_END_DATE_ONLY
});
check("\u5357\u5761\u522B\u540D\u53EA\u547D\u4E2D\u5468\u4E94\u5357\u5761\u89C2\u5BDF\uFF0C\u5468\u56DB\u540C\u70B9\u89C2\u5BDF\u88AB\u65F6\u6BB5\u6392\u9664", JSON.stringify(ids(south)) === JSON.stringify([6]), JSON.stringify(ids(south)));
var northWide = searchUncompiledObservations(JIA, { alias: "\u5317\u5761", start: "", end: "" });
check("\u4E0D\u586B\u65F6\u6BB5\u65F6\u5317\u5761\u522B\u540D\u4ECD\u4E0D\u4F1A\u635E\u51FA\u5357\u5761\u540C\u540D\u70B9", ids(northWide).every((id) => [V_NORTH_AM, V_NORTH_PM].includes(id)));
console.log("\n=== \u573A\u666F\u4E8C\uFF1A\u540C\u4E00\u89C2\u5BDF\u88AB\u4E24\u4EFD\u884C\u7A0B\u6682\u9009\uFF0C\u4E59\u7387\u5148\u786E\u8BA4 ===");
reset();
var s1 = selectObservation2({ bundleId: JIA, module: "visit", observationId: V_NORTH_AM, operator: "\u7532" });
check("\u7532\u6682\u9009\u6210\u529F", s1.ok, s1.message);
var afterJia = searchUncompiledObservations(JIA, { alias: "\u5317\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
var jiaRow = afterJia.find((item) => item.id === V_NORTH_AM);
check("\u7532\u91CD\u65B0\u641C\u7D22\u65F6\u8BE5\u89C2\u5BDF\u663E\u793A\u300C\u672C\u884C\u7A0B\u6682\u9009\u300D", jiaRow?.status === "\u672C\u884C\u7A0B\u6682\u9009");
var s2 = selectObservation2({ bundleId: YI, module: "visit", observationId: V_NORTH_AM, operator: "\u4E59" });
check("\u8349\u7A3F\u671F\u4E59\u4E5F\u53EF\u6682\u9009\u540C\u4E00\u6761\u89C2\u5BDF", s2.ok, s2.message);
var fromJiaView = searchUncompiledObservations(JIA, { alias: "\u5317\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
var conflictRow = fromJiaView.find((item) => item.id === V_NORTH_AM);
check("\u7532\u89C6\u89D2\u663E\u793A\u53CC\u65B9\u6682\u9009\u7684\u7ADE\u4E89\u5173\u7CFB\u5E76\u6807\u6CE8\u4E59\u884C\u7A0B", conflictRow?.status === "\u591A\u65B9\u6682\u9009" && conflictRow.bundleId === JIA && conflictRow.hint.includes("\u4E59"));
var yiConfirm = confirmBundle(YI, "\u4E59");
check("\u4E59\u7387\u5148\u786E\u8BA4\u884C\u7A0B\uFF0C1 \u6761\u89C2\u5BDF\u751F\u6548", yiConfirm.ok && yiConfirm.adopted === 1, yiConfirm.message);
var adoptedLink = listBundleLinks().find(
  (link) => link.observationId === V_NORTH_AM && link.bundleId === YI
);
check("\u4E59\u884C\u7A0B\u4E2D\u7684\u5173\u7CFB\u4E3A\u5DF2\u91C7\u7528", adoptedLink?.status === "\u5DF2\u91C7\u7528");
console.log("\n=== \u573A\u666F\u4E09\uFF1A\u7532\u91CD\u5F00\u6C47\u7F16\u5217\u8868\u6838\u5BF9\u5360\u7528\u60C5\u51B5\uFF0C\u786E\u8BA4\u65F6\u51B2\u7A81\u9879\u4E0D\u8BA1\u5165 ===");
var jiaLinksBefore = linksForBundle(JIA);
check("\u7532\u7684\u884C\u7A0B\u4ECD\u4FDD\u7559\u81EA\u5DF1\u7684\u6682\u9009\u5173\u7CFB", jiaLinksBefore.some((link) => link.observationId === V_NORTH_AM && link.status === "\u6682\u9009"));
var blockedView = searchUncompiledObservations(JIA, { alias: "\u5317\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
var blockedRow = blockedView.find((item) => item.id === V_NORTH_AM);
check("\u672A\u6C47\u7F16\u7ED3\u679C\u6807\u660E\u8BE5\u89C2\u5BDF\u5DF2\u5728\u4E59\u884C\u7A0B\u751F\u6548\u3001\u4E0D\u53EF\u52FE\u9009", blockedRow?.status === "\u5DF2\u88AB\u6709\u6548\u6C47\u7F16" && blockedRow.bundleId === YI);
var s3 = selectObservation2({ bundleId: JIA, module: "visit", observationId: V_NORTH_PM, operator: "\u7532" });
check("\u7532\u8865\u9009\u8303\u56F4\u5185\u5C1A\u53EF\u9009\u7684\u89C2\u5BDF\u6210\u529F", s3.ok, s3.message);
var duplicate = selectObservation2({ bundleId: JIA, module: "visit", observationId: V_NORTH_AM, operator: "\u7532" });
check("\u5DF2\u88AB\u6709\u6548\u6C47\u7F16\u7684\u89C2\u5BDF\u62D2\u7EDD\u518D\u6B21\u9009\u5165", !duplicate.ok && duplicate.message.includes("\u4E0D\u80FD\u91CD\u590D\u8BA1\u5165"));
var jiaConfirm = confirmBundle(JIA, "\u7532");
check("\u7532\u786E\u8BA4\uFF1A1 \u6761\u91C7\u7528\u30011 \u6761\u51B2\u7A81\u5931\u6548", jiaConfirm.adopted === 1 && jiaConfirm.conflicts === 1, jiaConfirm.message);
var jiaLinksAfter = linksForBundle(JIA);
var conflictLink = jiaLinksAfter.find((link) => link.observationId === V_NORTH_AM);
check("\u51B2\u7A81\u5173\u7CFB\u5E26\u51B2\u7A81\u6765\u6E90\uFF08\u4E59\u884C\u7A0B\u4E0E\u9009\u5165\u8BB0\u5F55\u53F7\uFF09", conflictLink?.status === "\u51B2\u7A81\u5931\u6548" && conflictLink.conflictWith?.bundleId === YI);
check("\u540C\u4E00\u6761\u89C2\u5BDF\u5168\u5C40\u53EA\u6709\u4E00\u6761\u5DF2\u91C7\u7528\u5173\u7CFB\uFF08\u4E0D\u4F1A\u8BA1\u5165\u4E24\u4EFD\u6C47\u7F16\uFF09", listBundleLinks().filter((link) => link.observationId === V_NORTH_AM && link.status === "\u5DF2\u91C7\u7528").length === 1);
var adoptedPm = jiaLinksAfter.find((link) => link.observationId === V_NORTH_PM);
check("\u5317\u5761\u4E0B\u5348\u89C2\u5BDF\u5728\u7532\u884C\u7A0B\u6B63\u5E38\u91C7\u7528", adoptedPm?.status === "\u5DF2\u91C7\u7528");
console.log("\n=== \u573A\u666F\u56DB\uFF1A\u518D\u6B21\u6309\u539F\u8303\u56F4\u641C\u7D22\uFF0C\u5DF2\u751F\u6548\u89C2\u5BDF\u9000\u51FA\u53EF\u9009\u7ED3\u679C\uFF0C\u6EAF\u6E90\u53EF\u56DE\u67E5 ===");
var again = searchUncompiledObservations(JIA, { alias: "\u5317\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
check("\u4E24\u6761\u5317\u5761\u89C2\u5BDF\u90FD\u4E0D\u518D\u662F\u53EF\u6C47\u7F16\u72B6\u6001", again.every((item) => item.status !== "\u53EF\u6C47\u7F16"));
var trace4 = traceObservation2("visit", V_NORTH_AM);
check("\u6EAF\u6E90\u5305\u542B\u4E59\u91C7\u7528\u3001\u7532\u51B2\u7A81\u4E24\u6761\u5173\u8054", trace4.length === 2 && trace4.some((l) => l.bundleId === YI && l.status === "\u5DF2\u91C7\u7528") && trace4.some((l) => l.bundleId === JIA && l.status === "\u51B2\u7A81\u5931\u6548"));
check("\u6EAF\u6E90\u4E8B\u4EF6\u542B\u91C7\u7528\u4E0E\u51B2\u7A81\u7559\u75D5", trace4.flatMap((l) => l.events).some((e) => e.action === "\u786E\u8BA4\u91C7\u7528") && trace4.flatMap((l) => l.events).some((e) => e.action === "\u9009\u5165\u51B2\u7A81"));
console.log("\n=== \u573A\u666F\u4E94\uFF1A\u8D1F\u8D23\u4EBA\u64A4\u4E0B\uFF08\u4E24\u6B65\u7559\u75D5\uFF09\uFF0C\u529E\u7406\u4E2D\u89C2\u5BDF\u4ECD\u4E0D\u53EF\u9009 ===");
var emptyReason = registerRemoval2({ linkId: adoptedLink.id, operator: "\u8D1F\u8D23\u4EBA\u5468\u5C9A", reason: "   " });
check("\u64A4\u4E0B\u539F\u56E0\u5FC5\u586B", !emptyReason.ok);
var openRemoval = registerRemoval2({ linkId: adoptedLink.id, operator: "\u8D1F\u8D23\u4EBA\u5468\u5C9A", reason: "\u73B0\u573A\u590D\u6838\u53D1\u73B0\u8BE5\u89C2\u5BDF\u70B9\u4F4D\u5F52\u5C5E\u9700\u8C03\u6574" });
check("\u767B\u8BB0\u64A4\u4E0B\u6210\u529F\u5E76\u8FDB\u5165\u529E\u7406\u4E2D", openRemoval.ok, openRemoval.message);
check("\u64A4\u4E0B\u529E\u7406\u4E2D\u4E8B\u9879\u51FA\u73B0\u5728\u5F85\u529E\u770B\u677F", listPendingRemovals().some((link) => link.id === adoptedLink.id));
var duringRemoval = searchUncompiledObservations(JIA, { alias: "\u5317\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
var duringRow = duringRemoval.find((item) => item.id === V_NORTH_AM);
check("\u672A\u6C47\u7F16\u5217\u8868\u5C1A\u672A\u66F4\u65B0\u65F6\u8BE5\u89C2\u5BDF\u663E\u793A\u64A4\u4E0B\u529E\u7406\u4E2D\u3001\u4E0D\u53EF\u52FE\u9009", duringRow?.status === "\u64A4\u4E0B\u529E\u7406\u4E2D");
var bundleRows = listRows("bundle");
var newBundleId = Math.max(...bundleRows.map((row) => Number(row.id))) + 1;
saveRows("bundle", [
  ...bundleRows,
  {
    id: newBundleId,
    status: "\u8349\u7A3F",
    pending: true,
    abnormal: false,
    \u884C\u7A0B\u540D\u79F0: "\u5317\u5761\u8865\u5F55\u884C\u7A0B\uFF08\u7532\uFF09",
    \u8986\u76D6\u65E5\u671F: "2026-11-27",
    \u6C47\u7F16\u4EBA\u5458: "\u7532",
    \u767B\u8BB0\u7F16\u53F7: `BUND-000${newBundleId}`,
    \u8D1F\u8D23\u4EBA: "\u5468\u5C9A",
    \u751F\u6548\u7248\u672C: "v1",
    \u9644\u6CE8: ""
  }
]);
var blockedSelect = selectObservation2({ bundleId: newBundleId, module: "visit", observationId: V_NORTH_AM, operator: "\u7532" });
check("\u64A4\u4E0B\u672A\u529E\u5B8C\u65F6\u7532\u65E0\u6CD5\u9009\u5165\u8BE5\u89C2\u5BDF", !blockedSelect.ok && blockedSelect.message.includes("\u64A4\u4E0B\u5C1A\u672A\u529E\u5B8C"));
console.log("\n=== \u573A\u666F\u516D\uFF1A\u529E\u5B8C\u64A4\u4E0B\u540E\u89C2\u5BDF\u56DE\u5230\u672A\u6C47\u7F16\u6C60\uFF0C\u7532\u91CD\u65B0\u9009\u5165\u5E76\u5E26\u8F6C\u51FA\u4F9D\u636E ===");
var finish = completeRemoval2({ linkId: adoptedLink.id, operator: "\u8D1F\u8D23\u4EBA\u5468\u5C9A" });
check("\u5B8C\u6210\u64A4\u4E0B\u6210\u529F", finish.ok, finish.message);
check("\u64A4\u4E0B\u5F85\u529E\u6E05\u7A7A", listPendingRemovals().length === 0);
var reopened = searchUncompiledObservations(newBundleId, { alias: "\u5317\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
var backRow = reopened.find((item) => item.id === V_NORTH_AM);
check("\u529E\u5B8C\u64A4\u4E0B\u4E14\u672A\u91CD\u65B0\u9009\u5165\u65F6\uFF0C\u89C2\u5BDF\u91CD\u65B0\u51FA\u73B0\u5728\u672A\u6C47\u7F16\u641C\u7D22", backRow?.status === "\u53EF\u6C47\u7F16");
var reselect = selectObservation2({ bundleId: newBundleId, module: "visit", observationId: V_NORTH_AM, operator: "\u7532" });
check("\u7532\u91CD\u65B0\u9009\u5165\u6210\u529F", reselect.ok, reselect.message);
var newLink = listBundleLinks().find((link) => link.bundleId === newBundleId && link.observationId === V_NORTH_AM);
check("\u65B0\u5173\u7CFB\u8BB0\u5F55\u8F6C\u51FA\u4E59\u884C\u7A0B\u7684\u4F9D\u636E\uFF08\u65E7\u6C47\u7F16\u3001\u64A4\u4E0B\u65F6\u95F4\u3001\u539F\u56E0\uFF09", newLink?.transferredFrom?.bundleId === YI && !!newLink.transferredFrom.removedAt && newLink.transferredFrom.reason.includes("\u70B9\u4F4D\u5F52\u5C5E"));
var finalConfirm = confirmBundle(newBundleId, "\u7532");
check("\u7532\u786E\u8BA4\u8865\u5F55\u884C\u7A0B\uFF0C\u89C2\u5BDF\u5728\u65B0\u884C\u7A0B\u751F\u6548", finalConfirm.ok && finalConfirm.adopted === 1, finalConfirm.message);
var finalSearch = searchUncompiledObservations(newBundleId, { alias: "\u5317\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
check("\u7532\u786E\u8BA4\u540E\u8BE5\u89C2\u5BDF\u4E0D\u518D\u663E\u793A\u4E3A\u672A\u6C47\u7F16", finalSearch.find((item) => item.id === V_NORTH_AM)?.status === "\u5DF2\u88AB\u6709\u6548\u6C47\u7F16");
var finalTrace = traceObservation2("visit", V_NORTH_AM);
var yiOldLink = finalTrace.find((link) => link.bundleId === YI);
check("\u4E59\u7684\u65E7\u884C\u7A0B\u4ECD\u53EF\u67E5\u5230\u91C7\u7528\u65F6\u95F4\u4E0E\u64A4\u4E0B\u65F6\u95F4", yiOldLink?.status === "\u5DF2\u64A4\u4E0B" && !!yiOldLink.removalOpenedAt && !!yiOldLink.removalClosedAt);
check("\u65E7\u884C\u7A0B\u7559\u75D5\u5305\u542B\u767B\u8BB0\u64A4\u4E0B\u4E0E\u5B8C\u6210\u64A4\u4E0B\u4E24\u4E2A\u52A8\u4F5C", yiOldLink?.events.some((e) => e.action === "\u767B\u8BB0\u64A4\u4E0B") && yiOldLink.events.some((e) => e.action === "\u5B8C\u6210\u64A4\u4E0B"));
var finalLink = finalTrace.find((link) => link.bundleId === newBundleId);
check("\u65B0\u884C\u7A0B\u4FDD\u7559\u6765\u6E90\u5FEB\u7167\u4E0E\u8F6C\u5165\u4E8B\u4EF6", finalLink?.status === "\u5DF2\u91C7\u7528" && finalLink.events.some((e) => e.action === "\u9009\u5165" && e.detail.includes("\u64A4\u4E0B\u540E\u8F6C\u5165")));
console.log("\n=== \u573A\u666F\u4E03\uFF1A\u64A4\u4E0B\u529E\u7406\u4E2D\u82E5\u5F3A\u884C\u786E\u8BA4\u884C\u7A0B\uFF0C\u51B2\u7A81\u9879\u4E0D\u80FD\u8BA1\u5165\uFF08\u9632\u5FA1\u6027\u89C4\u5219\uFF09===");
reset();
reopenBundles([JIA, YI]);
selectObservation2({ bundleId: JIA, module: "visit", observationId: V_SOUTH_AM, operator: "\u7532" });
selectObservation2({ bundleId: YI, module: "visit", observationId: V_SOUTH_AM, operator: "\u4E59" });
confirmBundle(YI, "\u4E59");
var yiAdopted = listBundleLinks().find(
  (link) => link.bundleId === YI && link.observationId === V_SOUTH_AM && link.status === "\u5DF2\u91C7\u7528"
);
registerRemoval2({ linkId: yiAdopted.id, operator: "\u8D1F\u8D23\u4EBA\u5468\u5C9A", reason: "\u7B49\u5F85\u8865\u5145\u6750\u6599" });
var stillBlocked = selectObservation2({ bundleId: JIA, module: "visit", observationId: V_SOUTH_AM, operator: "\u7532" });
check("\u64A4\u4E0B\u529E\u7406\u4E2D\u91CD\u590D\u9009\u5165\u4ECD\u88AB\u62D2\u7EDD", !stillBlocked.ok && stillBlocked.message.includes("\u64A4\u4E0B\u5C1A\u672A\u529E\u5B8C"));
var defensive = bundle_exports.confirmBundleLinks(listBundleLinks(), listRows("bundle"), { bundleId: JIA, operator: "\u7532" });
check("\u529E\u7406\u4E2D\u786E\u8BA4\u884C\u7A0B\uFF1A\u7532\u7684\u6682\u9009\u51B2\u7A81\u5931\u6548\u3001\u4E0D\u8BA1\u5165\u7532\u6C47\u7F16", defensive.conflicts.length === 1 && defensive.adopted.length === 0);
check("\u51B2\u7A81\u8BF4\u660E\u6307\u660E\u64A4\u4E0B\u8FD8\u5DEE\u5B8C\u6210\u6B65\u9AA4", defensive.conflicts[0].events.at(-1)?.detail.includes("\u64A4\u4E0B\u5C1A\u672A\u529E\u5B8C"));
check("\u5F85\u529E\u770B\u677F\u4ECD\u80FD\u770B\u51FA\u8FD8\u5DEE\u300C\u5B8C\u6210\u64A4\u4E0B\u300D", listPendingRemovals().length === 1);
check("\u7532\u7684\u884C\u7A0B\u672C\u8EAB\u4ECD\u505C\u7559\u5728\u53EF\u7F16\u8F91\u72B6\u6001\uFF0C\u529E\u5B8C\u540E\u53EF\u7EE7\u7EED", listRows("bundle").find((r) => Number(r.id) === JIA)?.status === "\u8349\u7A3F");
completeRemoval2({ linkId: yiAdopted.id, operator: "\u8D1F\u8D23\u4EBA\u5468\u5C9A" });
var againSelect = selectObservation2({ bundleId: JIA, module: "visit", observationId: V_SOUTH_AM, operator: "\u7532" });
check("\u529E\u5B8C\u64A4\u4E0B\u540E\u7532\u53EF\u5728\u539F\u8349\u7A3F\u884C\u7A0B\u7EE7\u7EED\u9009\u5165", againSelect.ok, againSelect.message);
var secondConfirm = confirmBundle(JIA, "\u7532");
check("\u7532\u968F\u540E\u786E\u8BA4\u884C\u7A0B\uFF0C\u89C2\u5BDF\u5728\u539F\u884C\u7A0B\u751F\u6548", secondConfirm.ok && secondConfirm.adopted === 1, secondConfirm.message);
console.log("\n=== \u573A\u666F\u516B\uFF1A\u9000\u9009\u3001\u884C\u7A0B\u64A4\u56DE\u91CA\u653E\u4E0E\u5DF2\u786E\u8BA4\u884C\u7A0B\u4E0D\u53EF\u518D\u7F16\u8F91 ===");
reset();
reopenBundles([JIA, YI]);
var sel = selectObservation2({ bundleId: JIA, module: "visit", observationId: V_NORTH_PM, operator: "\u7532" });
var tempLink = listBundleLinks().find((link) => link.bundleId === JIA && link.observationId === V_NORTH_PM);
var unsel = unselectObservation2({ bundleId: JIA, linkId: tempLink.id, operator: "\u7532" });
check("\u8349\u7A3F\u671F\u53EF\u9000\u9009\u6682\u9009\u89C2\u5BDF", unsel.ok && !listBundleLinks().some((link) => link.id === tempLink.id));
selectObservation2({ bundleId: YI, module: "visit", observationId: V_SOUTH_AM, operator: "\u4E59" });
confirmBundle(YI, "\u4E59");
var editAfterConfirm = selectObservation2({ bundleId: YI, module: "visit", observationId: V_NORTH_AM, operator: "\u4E59" });
check("\u5DF2\u786E\u8BA4\u884C\u7A0B\u4E0D\u80FD\u518D\u9009\u5165\u89C2\u5BDF", !editAfterConfirm.ok && editAfterConfirm.message.includes("\u8349\u7A3F\u6216\u5F85\u786E\u8BA4"));
var withdraw = withdrawBundle(YI, "\u8D1F\u8D23\u4EBA\u5468\u5C9A");
check("\u64A4\u56DE\u5DF2\u786E\u8BA4\u884C\u7A0B\u6210\u529F\u5E76\u91CA\u653E\u5176\u89C2\u5BDF", withdraw.ok);
var freed = searchUncompiledObservations(JIA, { alias: "\u5357\u5761", start: FRIDAY_START, end: FRIDAY_END_DATE_ONLY });
check("\u88AB\u64A4\u56DE\u884C\u7A0B\u4E0B\u7684\u89C2\u5BDF\u56DE\u5230\u672A\u6C47\u7F16\u6C60", freed.some((item) => item.id === V_SOUTH_AM && item.status === "\u53EF\u6C47\u7F16"));
var withdrawnTrace = traceObservation2("visit", V_SOUTH_AM);
check("\u64A4\u56DE\u52A8\u4F5C\u5728\u65E7\u5173\u7CFB\u4E0A\u7559\u75D5", withdrawnTrace.some((link) => link.events.some((e) => e.action === "\u968F\u884C\u7A0B\u64A4\u56DE")));
console.log(`
${failures === 0 ? "\u5168\u90E8\u573A\u666F\u901A\u8FC7 \u2705" : `\u5B58\u5728 ${failures} \u4E2A\u5931\u8D25\u65AD\u8A00 \u274C`}`);
process.exit(failures === 0 ? 0 : 1);
