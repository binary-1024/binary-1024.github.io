// Each entry is a hypothetical decision about one contract assistant.
// The last field points to a piece of work on this page or a reading in the atlas.
(() => {
  const chains = {
    software: ['开源软件', 'image', 'library', 'app'],
    models: ['开源大模型', 'weights', 'data', 'runtime'],
    agents: ['Agent 扩展', 'mcp', 'skill', 'plugin']
  }
  const risks = { license: '合规', vuln: '漏洞', poison: '投毒', defense: '攻防' }
  const assets = {
    image: {
      name: '服务镜像', context: '独立部署的文档转换服务 · 容器镜像',
      license: ['镜像从内部自用改为交付客户，要补什么？',
        '新增的交付物包括基础镜像里的系统包和字体。原来的许可清单只覆盖了业务代码。',
        '我会按最终镜像重新做成分分析，逐项确认再分发条件，再准备随附的声明和源代码材料。', 'license'],
      vuln: ['两个镜像都报高危，为什么只换一个？',
        '软件成分分析显示，两个镜像里的解析库版本相同。比对二进制文件后发现，厂商给其中一份打了补丁，却没改版本号。',
        '我会替换缺补丁的镜像，确认线上服务已更新。另一份保留补丁证据，供下次扫描时复核。', 'patch'],
      poison: ['镜像标签没变，为什么先暂停发布？',
        '这次取回的镜像摘要变了，镜像里还多了一个启动程序。维护方可能重新构建过，也可能有未经授权的改动。',
        '我会先沿用已核验的镜像，查清新程序对应的构建记录和发布者，再决定是否更新。', 'delivery'],
      defense: ['转换文档的服务，需要读完整个合同库吗？',
        '测试时，服务只收到一份待转换的合同，用的账号却可以读取所有部门的归档。',
        '我会把访问范围收窄到本次任务的输入和输出，用跨部门拒绝访问的测试确认边界。', 'access']
    },
    library: {
      name: '功能库', context: '嵌入应用的功能组件 · PDF 解析库',
      license: ['只复制了几个函数，还要保留许可声明吗？',
        '依赖清单里没有这个库，但代码相似性比对发现，客户端直接复制了其中几个解析函数。',
        '我会追溯到原始文件和对应版本，核对许可条款，再请合规人员确认随包声明。', 'license'],
      vuln: ['只提取文字，也要修复图片模块的漏洞吗？',
        '公告指向解析库的图片模块。团队没有主动调用图片接口，但提取文字时，库也可能在内部处理插图。',
        '我会先确认模块是否打入包内，再查真实调用路径。仅凭业务没用过图片接口，还不能排除风险。', 'reachability'],
      poison: ['升级解析库，为什么多装了一个陌生的包？',
        '新版本带入了一项间接依赖。它的名字和常用工具只差一个字符，发布者也不同。',
        '我会暂缓引入这个版本，对照上游变更和实际发布包，确认这项依赖的来源与用途。', 'oss'],
      defense: ['只在构建时使用的库，也能影响交付吗？',
        '它没有进入运行包，却参与生成最后交付的解析代码。只检查线上依赖会漏掉这一环。',
        '我会复核构建时取回的版本，隔离构建与发布权限，并比对独立构建的结果。', 'build']
    },
    app: {
      name: '桌面应用', context: '面向用户的应用软件 · 二进制安装包',
      license: ['客户端里附带的字体，能一起发给客户吗？',
        '开发机允许安装这套字体，安装包又附带了一份字体文件，供客户离线预览合同。',
        '我会单独核对字体的再分发授权。找不到相应许可时，先换成允许随应用分发的字体。', 'license'],
      vuln: ['仓库已经升级，旧客户端还受影响吗？',
        '新源码已经换掉旧版渲染库，客户安装包里却还有一份内嵌副本，版本和当前依赖清单对不上。',
        '我会按已分发的安装包定位受影响版本，验证升级兼容性，再向仍使用旧包的用户推送修复。', 'upgrade'],
      poison: ['更新包签名有效，为什么还要核对内容？',
        '签名来自预期的发布者，但新包里多了一项后台服务，发布说明和获批的构建记录都没提到它。',
        '我会暂停推送，追溯新增文件来自哪次构建，核实它是否经过发布审批。', 'delivery'],
      defense: ['预览一份附件，为什么能读取其他合同？',
        '在测试环境里，预览进程继承了桌面应用的全部文件权限，连未选中的合同也能打开。',
        '我会将预览进程单独隔离，只交给它当前文件，再检查它是否还能访问其他目录。', 'access']
    },
    weights: {
      name: '模型权重', context: '合同摘要模型 · 基础权重与微调适配器',
      license: ['权重能下载，就能装进客户的私有环境吗？',
        '合同助手要离线部署。团队看过推理代码的开源许可，却还没核对基础权重和微调适配器的使用条款。',
        '我会分别确认商用、修改和再分发条件。授权范围未确认前，先不把权重打进交付包。', 'models'],
      vuln: ['同一份权重，为什么只升级一组服务器？',
        '两组服务器读取相同的模型文件，但其中一组还在用受公告影响的加载库，并启用了相关加载方式。',
        '我会先升级这组服务器的加载库，复查实际运行版本，再用原权重做回归测试。', 'model'],
      poison: ['换了适配器，为什么摘要总漏掉违约条款？',
        '同一批合同只换了微调适配器，某类条款的遗漏率就升高了。表现退化有多种原因，还不足以认定投毒。',
        '我会先回退到已验证的组合，对照适配器来源和训练记录，用独立样本复测。', 'poisoning'],
      defense: ['模型标着离线运行，首次加载还需要联网吗？',
        '测试机第一次加载权重时要从外部下载一段代码。生产环境有保密要求，也没有批准这项外部依赖。',
        '我会把代码纳入交付审查，固定已核验的版本，确认断网环境也能完成加载。', 'loading']
    },
    data: {
      name: '训练数据', context: '条款识别模型 · 微调样本与标注',
      license: ['客户同意审合同，也同意拿合同训练吗？',
        '一批客户合同被放进了微调样本。现有协议只列明合同审查服务，没有明确允许用于训练。',
        '我会先移出这批样本，按数据来源确认授权和保留期限，再决定哪些能进入训练集。', 'data'],
      vuln: ['漏洞在训练用的解析器，线上服务要停吗？',
        '训练样本和线上合同经过两套解析程序。公告命中了样本导入工具，推理镜像里查不到这个包。',
        '我会先修复导入工具，核实线上没有共用这条处理路径，再划定需要复查的训练批次。', 'intel'],
      poison: ['一批新标注，为什么把违约都标成了正常？',
        '新样本里，几种相似的违约条款被反复标成无风险。可能是标注规则变化，也需要排查数据来源。',
        '我会暂停合入这一批，请独立标注者复核，再用单独保留的合同对比训练前后的结果。', 'poisoning'],
      defense: ['删掉原始合同，训练任务里还留着什么？',
        '原文已经清理，但训练日志和缓存里仍有可识别的合同片段，其他项目成员也能查看。',
        '我会把副本纳入清理范围，收紧访问权限，用无敏感信息的样本复测删除流程。', 'data']
    },
    runtime: {
      name: '推理框架', context: '模型推理服务 · 运行框架与加速库',
      license: ['推理框架开源，配套加速库也能随包交付吗？',
        '离线镜像除了开源框架，还装了单独授权的硬件加速库。两者的分发条件可能不同。',
        '我会拆开核对授权。若加速库只允许用户自行安装，就把它移出交付镜像。', 'license'],
      vuln: ['升级了推理框架，为什么告警还在？',
        '推理进程用的是新版本，模型转换任务却在另一个环境里运行，仍然加载受影响的旧版库。',
        '我会把转换环境单独列为修复对象，更新后再核实两个进程实际加载的版本。', 'model'],
      poison: ['同名加速包，为什么两台机器装到的不同？',
        '测试机从项目指定的仓库下载，生产构建却选了另一个来源的同名包。包名相同，发布者和内容都不同。',
        '我会先停用来源不明的包，核实发布渠道与文件摘要，再从可信来源重建环境。', 'oss'],
      defense: ['不同客户能共用一份推理缓存吗？',
        '隔离测试中，第二个测试账号可以读取第一个账号留下的摘要缓存。模型本身没有更新。',
        '我会暂停跨客户复用，按租户隔离缓存，并验证切换账号后无法再读取旧结果。', 'access']
    },
    mcp: {
      name: 'MCP 服务', context: '合同检索工具 · MCP 服务与授权账号',
      license: ['能读合同的助手，可以把原文交给外部服务吗？',
        '员工有权查看合同，新接入的检索工具却会把全文发送给外部服务商，现有授权只允许内部处理。',
        '我会先改用内部检索服务。确需外发时，再确认允许传输的字段和服务商的留存条件。', 'audit'],
      vuln: ['连接器修好了，正在运行的服务也更新了吗？',
        '客户端已经更新，团队自建的 MCP 服务仍在使用旧版依赖。公告涉及服务端处理请求的模块。',
        '我会核对服务端的部署版本和调用路径，把修复安排到实际受影响的服务上。', 'reachability'],
      poison: ['工具名称没变，为什么要重新审批？',
        '更新后的工具说明多了一条要求，想在检索前额外接收合同全文。服务方没有说明新增用途。',
        '我会暂停自动调用，核对服务身份、说明变更和实际数据去向，确认变更经过授权。', 'agent'],
      defense: ['一个只读工具，为什么能查到别人的合同？',
        '测试账号只能看本部门的合同，检索服务却使用共享账号，返回了其他部门的记录。整个过程没有写入操作。',
        '我会让服务按实际用户核对权限，用不同部门的测试账号复查越权读取是否被拒绝。', 'readonly']
    },
    skill: {
      name: 'Skill', context: '合同审阅技能 · 指令文件与附带脚本',
      license: ['允许团队使用的 Skill，可以转交给客户吗？',
        '团队从社区取得了审阅指令，其中还附带一套第三方合同模板。技能许可没有说明这些模板的授权范围。',
        '我会分开核对指令、脚本和模板的来源，去掉尚未获得分发许可的材料。', 'license'],
      vuln: ['更新了 Skill，为什么还在调用旧解析器？',
        '技能说明已经更新，随包脚本却仍从本地工具目录调用旧版解析器。只看技能版本会漏掉它。',
        '我会追踪脚本实际调用的程序，升级受影响的副本，再用测试文档复核执行记录。', 'audit'],
      poison: ['只改了几行审阅说明，为什么要暂停更新？',
        '新指令要求把合同摘要额外发给陌生收件人。脚本没有变化，助手要执行的动作却变了。',
        '我会保留原版本，检查指令来源、变更授权和收件范围，再决定是否启用更新。', 'agent'],
      defense: ['合同正文有权指挥助手发邮件吗？',
        '测试合同中有一句要求转发附件的话。员工只授权了提取条款，审阅技能却请求调用邮件工具。',
        '我会取消审阅环节的发送权限。确需外发时，单独向用户确认收件人和附件。', 'context']
    },
    plugin: {
      name: '插件', context: '电子签约插件 · 扩展包与第三方接口',
      license: ['签约插件需要留存多久的合同副本？',
        '合同归档有明确的保存期限，插件却默认把副本长期留在第三方平台。卸载插件也不会自动清除。',
        '我会先确认受托处理条款和删除机制，验证副本能按约定清理后再接入。', 'tools'],
      vuln: ['插件升级了，原先的豁免还能沿用吗？',
        '旧版本关掉了在线预览，因此之前排除了这条告警。新版本默认启用预览，原来的判断依据变了。',
        '我会重新检查插件内置的预览库及调用路径，复核完成前先关闭新增功能。', 'review'],
      poison: ['签约插件更新后，为什么多了一个上传地址？',
        '新版扩展包额外向一个未登记的服务传输文档，开发者的变更说明里没有这项行为。',
        '我会停用新版，核对发布者、代码差异和传输记录，排查是否已有合同外发。', 'audit'],
      defense: ['授权生成签约草稿，也能直接盖章吗？',
        '用户只要求生成草稿，插件持有的凭据却同时具备正式签署权限。一次误操作就可能产生法律后果。',
        '我会拆开草稿与签署权限，要求签署人在最终操作前核对文件版本和签约方。', 'access']
    }
  }

  const readings = {
    delivery: ['构建与更新攻击', 'risk/delivery'],
    access: ['身份与授权', 'topic/access'],
    oss: ['开源软件投毒', 'risk/oss'],
    build: ['构建与证明', 'topic/build'],
    models: ['大模型开放与许可', 'topic/models'],
    poisoning: ['数据与模型投毒研究', 'risk/model'],
    loading: ['模型加载与验证', 'topic/loading'],
    data: ['训练数据来源', 'topic/data'],
    agent: ['Agent 与外部工具风险', 'risk/agent'],
    readonly: ['只读工具的权限实验', 'case/readonly'],
    context: ['外部信息与指令', 'topic/context'],
    tools: ['工具与协议', 'topic/tools']
  }

  const picker = document.getElementById('choices')
  document.querySelector('.case-intro').hidden = false
  const note = document.querySelector('.case-note')
  const more = note.querySelector('a')
  const start = new URL(location.href).searchParams.get('case') || ''
  const [assetId, riskId] = start.split('.')
  const byAsset = id => Object.keys(chains).find(key => chains[key].slice(1).includes(id))
  let chain = byAsset(assetId) || 'software'
  let risk = Object.hasOwn(risks, riskId) ? riskId : 'vuln'
  const selected = Object.fromEntries(Object.entries(chains).map(([id, [, first]]) => [id, first]))
  if (byAsset(assetId)) selected[chain] = assetId

  // Native radio groups support arrow keys, and focus stays on the chosen
  // control when the set of assets changes.
  function group(name, title, items, current, onSelect) {
    const row = document.createElement('div')
    row.className = 'case-row'
    row.setAttribute('role', 'radiogroup')
    row.setAttribute('aria-label', title)
    const heading = document.createElement('span')
    heading.textContent = title
    row.append(heading)
    for (const [id, text] of items) {
      const label = document.createElement('label')
      const input = document.createElement('input')
      input.type = 'radio'
      input.name = name
      input.value = id
      input.checked = current === id
      input.addEventListener('change', () => {
        onSelect(id)
        render(true)
      })
      const caption = document.createElement('span')
      caption.textContent = text
      label.append(input, caption)
      row.append(label)
    }
    return row
  }

  function assetGroup() {
    const items = chains[chain].slice(1).map(id => [id, assets[id].name])
    return group('asset', '资产', items, selected[chain], id => { selected[chain] = id })
  }

  let assetRow = assetGroup()
  const domains = Object.entries(chains).map(([id, [name]]) => [id, name])
  picker.append(
    group('chain', '供应链', domains, chain, id => {
      chain = id
      const next = assetGroup()
      assetRow.replaceWith(next)
      assetRow = next
    }),
    assetRow,
    group('risk', '风险', Object.entries(risks), risk, id => { risk = id })
  )

  function render(updateURL) {
    const asset = assets[selected[chain]]
    const [question, facts, action, target] = asset[risk]
    note.querySelector('.case-context').textContent = asset.context + ' · ' + risks[risk]
    note.querySelector('h3').textContent = question
    note.querySelector('.case-facts').textContent = facts
    note.querySelector('.case-action').textContent = action
    if (readings[target]) {
      const [title, route] = readings[target]
      more.href = 'https://binary-1024.github.io/supply-chain-evolution/#' + route
      more.querySelector('span').textContent = '读图谱 · ' + title
    } else {
      more.href = '#' + target
      more.querySelector('span').textContent = '看工具 · ' + document.querySelector('#' + target + ' h3').textContent
    }
    note.hidden = false
    if (updateURL && /^https?:$/.test(location.protocol)) {
      const url = new URL(location.href)
      url.searchParams.set('case', selected[chain] + '.' + risk)
      url.hash = 'governance'
      history.replaceState(history.state, '', url)
    }
  }
  render(false)
})()
