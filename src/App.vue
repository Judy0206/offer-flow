<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div class="brand">🏠 合租<span>管家</span></div>
      <div class="home-card">
        <div class="home-title">我们的合租小家</div>
        <div class="home-sub">上海 · 4 位室友</div>
      </div>
      <nav>
        <a href="#overview" class="active">总览</a>
        <a href="#expenses">费用 AA</a>
        <a href="#cleaning">清洁排班</a>
        <a href="#supplies">公共物品</a>
        <a href="#rules">室友公约</a>
      </nav>
      <div class="sidebar-tip">把钱、家务和规则讲清楚，让合租更轻松。</div>
    </aside>

    <main class="main">
      <header class="topbar" id="overview">
        <div>
          <div class="eyebrow">ROOMMATE LIFE MANAGER</div>
          <h1>合租生活管家</h1>
          <p>今天也一起把合租生活安排得明明白白。</p>
        </div>
        <div class="avatars">
          <span>怡</span><span>林</span><span>陈</span><span>哲</span>
        </div>
      </header>

      <section class="hero">
        <div>
          <span class="pill">✨ 今日提醒</span>
          <h2>2 笔费用待结清，明天轮到小陈打扫客厅</h2>
          <p>洗衣液库存偏低，建议本周补货。公共冰箱新增一条到期提醒。</p>
        </div>
        <button class="primary" @click="toast('已将今日提醒同步给全部室友')">一键提醒室友</button>
      </section>

      <section class="stats">
        <article class="stat-card"><span>本月公共支出</span><strong>¥ 1,846</strong><small>较上月 ↓ 8%</small></article>
        <article class="stat-card"><span>待我支付</span><strong>¥ 236</strong><small>2 笔待结算</small></article>
        <article class="stat-card"><span>本周值日</span><strong>3 / 4</strong><small>完成率 75%</small></article>
        <article class="stat-card"><span>库存预警</span><strong>2 项</strong><small>洗衣液 · 垃圾袋</small></article>
      </section>

      <div class="content-grid">
        <div class="left-col">
          <section class="panel" id="expenses">
            <div class="panel-head">
              <div><span class="section-label">MONEY</span><h3>💰 费用 AA 分摊</h3></div>
              <button class="primary" @click="showExpense = true">+ 记一笔</button>
            </div>
            <div class="bill-list">
              <div class="bill-row" v-for="bill in bills" :key="bill.name">
                <div><b>{{ bill.name }}</b><small>{{ bill.date }}</small></div>
                <div class="amount">¥ {{ bill.amount }}</div>
                <div><span class="sub-label">付款人</span>{{ bill.payer }}</div>
                <div><span class="sub-label">分摊</span>{{ bill.split }}</div>
                <span :class="['status', bill.statusClass]">{{ bill.status }}</span>
              </div>
            </div>
          </section>

          <section class="panel" id="cleaning">
            <div class="panel-head">
              <div><span class="section-label">CHORES</span><h3>🧹 清洁值日排班</h3></div>
              <button class="soft" @click="rotateCleaning">一键轮换</button>
            </div>
            <div class="schedule">
              <div class="schedule-item" v-for="item in cleaning" :key="item.area">
                <div class="day">{{ item.day }}</div>
                <div class="schedule-main"><b>{{ item.area }}</b><small>{{ item.person }}</small></div>
                <button :class="['check-btn', {done:item.done}]" @click="item.done = !item.done">{{ item.done ? '✓ 已完成' : '完成打卡' }}</button>
              </div>
            </div>
          </section>
        </div>

        <div class="right-col">
          <section class="panel" id="supplies">
            <div class="panel-head">
              <div><span class="section-label">SUPPLIES</span><h3>🧻 公共物品</h3></div>
              <button class="soft" @click="showSupply = true">+ 登记</button>
            </div>
            <div class="supply-item" v-for="item in supplies" :key="item.name">
              <div class="supply-top"><b>{{ item.name }}</b><span :class="['status', item.level < 35 ? 'danger' : item.level < 55 ? 'warn' : 'ok']">{{ item.level < 35 ? '低库存' : item.level < 55 ? '偏低' : '充足' }}</span></div>
              <div class="progress"><div class="bar" :style="{width:item.level+'%'}"></div></div>
              <small>当前库存约 {{ item.level }}%</small>
            </div>
          </section>

          <section class="panel" id="rules">
            <div class="panel-head">
              <div><span class="section-label">AGREEMENT</span><h3>📜 室友公约</h3></div>
              <button class="soft" @click="showRule = true">+ 新增</button>
            </div>
            <div class="rule-item" v-for="(rule, i) in rules" :key="rule.title">
              <span class="rule-no">0{{ i+1 }}</span>
              <div><b>{{ rule.title }}</b><p>{{ rule.text }}</p></div>
            </div>
          </section>
        </div>
      </div>

      <section class="ai-panel">
        <div class="ai-icon">✦</div>
        <div class="ai-copy">
          <span class="section-label light">AI ROOMMATE ASSISTANT</span>
          <h3>AI 合租助手</h3>
          <p>分摊费用、协调值日冲突、整理公约，交给 AI 先给一个不伤感情的方案。</p>
          <div class="quick-actions">
            <button @click="aiQuery='这笔电费怎么分更公平？'">这笔电费怎么分？</button>
            <button @click="aiQuery='小陈本周出差，帮我们重新排值日'">小陈出差，重排值日</button>
            <button @click="aiQuery='帮我们生成一份冰箱使用公约'">生成冰箱公约</button>
          </div>
          <div class="ai-input"><input v-model="aiQuery" placeholder="输入你们遇到的合租问题…" @keyup.enter="askAI"><button @click="askAI">问问 AI</button></div>
          <div v-if="aiAnswer" class="ai-answer">{{ aiAnswer }}</div>
        </div>
      </section>
    </main>

    <div v-if="showExpense" class="modal" @click.self="showExpense=false"><div class="modal-card">
      <h3>新增公共费用</h3>
      <label>费用名称<input v-model="newBill.name" placeholder="如：9月水费"></label>
      <label>金额<input v-model="newBill.amount" type="number" placeholder="0.00"></label>
      <label>付款人<select v-model="newBill.payer"><option>婧怡</option><option>小林</option><option>小陈</option><option>阿哲</option></select></label>
      <label>分摊方式<select v-model="newBill.split"><option>4 人均摊</option><option>3 人参与</option><option>按实际使用分摊</option></select></label>
      <div class="modal-actions"><button class="soft" @click="showExpense=false">取消</button><button class="primary" @click="addBill">确认记账</button></div>
    </div></div>

    <div v-if="showSupply" class="modal" @click.self="showSupply=false"><div class="modal-card"><h3>登记公共物品</h3><label>物品名称<input v-model="newSupply.name" placeholder="如：厨房纸"></label><label>当前库存（%）<input v-model.number="newSupply.level" type="number" min="0" max="100"></label><div class="modal-actions"><button class="soft" @click="showSupply=false">取消</button><button class="primary" @click="addSupply">保存</button></div></div></div>

    <div v-if="showRule" class="modal" @click.self="showRule=false"><div class="modal-card"><h3>新增室友公约</h3><label>标题<input v-model="newRule.title" placeholder="如：公共冰箱管理"></label><label>规则内容<textarea v-model="newRule.text" rows="4" placeholder="写下大家共同遵守的规则"></textarea></label><div class="modal-actions"><button class="soft" @click="showRule=false">取消</button><button class="primary" @click="addRule">保存</button></div></div></div>

    <div v-if="toastMsg" class="toast">{{ toastMsg }}</div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'

const bills = ref([
  { name:'9 月电费', date:'09/10', amount:'328', payer:'小林', split:'4 人均摊', status:'待结清', statusClass:'warn' },
  { name:'宽带费', date:'09/01', amount:'180', payer:'婧怡', split:'4 人均摊', status:'已结清', statusClass:'ok' },
  { name:'厨房用品', date:'09/08', amount:'96', payer:'小陈', split:'3 人参与', status:'结算中', statusClass:'info' }
])

const cleaning = ref([
  { day:'周一', area:'客厅 + 阳台', person:'小陈', done:false },
  { day:'周三', area:'厨房', person:'小林', done:true },
  { day:'周五', area:'卫生间', person:'婧怡', done:true },
  { day:'周日', area:'公共区域整理', person:'阿哲', done:true }
])

const supplies = ref([
  { name:'洗衣液', level:22 }, { name:'垃圾袋', level:34 }, { name:'抽纸', level:78 }, { name:'洗洁精', level:61 }
])

const rules = ref([
  { title:'安静时间', text:'23:00 后降低音量，线上会议尽量使用耳机。' },
  { title:'访客提前说明', text:'留宿访客需提前在群内告知其他室友。' },
  { title:'公共区域随手恢复', text:'使用厨房、客厅后及时清洁，物品归位。' },
  { title:'公共支出透明', text:'超过 ¥100 的公共采购先在群内确认。' }
])

const showExpense = ref(false), showSupply = ref(false), showRule = ref(false)
const newBill = reactive({name:'', amount:'', payer:'婧怡', split:'4 人均摊'})
const newSupply = reactive({name:'', level:50})
const newRule = reactive({title:'', text:''})
const aiQuery = ref('')
const aiAnswer = ref('')
const toastMsg = ref('')

function toast(msg){ toastMsg.value = msg; setTimeout(()=>toastMsg.value='',1800) }
function addBill(){
  bills.value.unshift({name:newBill.name||'新增费用',date:'今天',amount:newBill.amount||'0',payer:newBill.payer,split:newBill.split,status:'待结清',statusClass:'warn'})
  showExpense.value=false; toast('费用已记录，并生成 AA 明细')
}
function addSupply(){ if(newSupply.name) supplies.value.unshift({name:newSupply.name,level:newSupply.level||50}); showSupply.value=false; toast('公共物品已登记') }
function addRule(){ if(newRule.title) rules.value.push({title:newRule.title,text:newRule.text||'待室友共同确认'}); showRule.value=false; toast('公约已新增，等待室友确认') }
function rotateCleaning(){ const names=cleaning.value.map(i=>i.person); cleaning.value.forEach((i,idx)=>i.person=names[(idx+1)%names.length]); toast('下一周期值日已完成轮换') }
function askAI(){
  if(!aiQuery.value.trim()) return
  aiAnswer.value = '建议先保持每个人本周总任务量基本一致，再将有时间冲突的任务与空闲室友做等量互换；调整后同步到排班表，并在群内确认，避免口头约定遗漏。'
}
</script>
