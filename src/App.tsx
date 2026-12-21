import { useMemo, useState } from "react";
import {
  Activity, Bell, CalendarDays, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, ClipboardCheck, Dumbbell, LayoutDashboard, LogOut, Menu, Plus,
  Search, Settings, ShieldCheck, Users, Wallet, X, Clock3, UserRound, MoreHorizontal
} from "lucide-react";

type Section = "overview" | "members" | "groups" | "schedule" | "attendance" | "coaches" | "payments";
type Member = { name: string; group: string; status: "Активен" | "Пауза"; joined: string };

const initialMembers: Member[] = [
  { name: "Артём Волков", group: "MMA • Продвинутые", status: "Активен", joined: "12.09.2026" },
  { name: "Даниил Смирнов", group: "MMA • Начинающие", status: "Активен", joined: "18.09.2026" },
  { name: "Марк Алиев", group: "Бокс • Юниоры", status: "Активен", joined: "21.09.2026" },
  { name: "Илья Ковалёв", group: "MMA • Продвинутые", status: "Пауза", joined: "02.10.2026" },
  { name: "Тимур Хасанов", group: "Грэпплинг", status: "Активен", joined: "05.10.2026" },
  { name: "Никита Орлов", group: "MMA • Начинающие", status: "Активен", joined: "11.10.2026" },
];

const nav: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Обзор", icon: LayoutDashboard },
  { id: "members", label: "Участники", icon: Users },
  { id: "groups", label: "Группы", icon: Dumbbell },
  { id: "schedule", label: "Расписание", icon: CalendarDays },
  { id: "attendance", label: "Посещаемость", icon: ClipboardCheck },
  { id: "coaches", label: "Тренеры", icon: UserRound },
  { id: "payments", label: "Абонементы и платежи", icon: Wallet },
];

const sessions = [
  { time: "09:00", title: "MMA • Начинающие", coach: "Александр Петров", people: "12 участников", color: "mint" },
  { time: "11:30", title: "Бокс • Юниоры", coach: "Дмитрий Соколов", people: "8 участников", color: "blue" },
  { time: "17:00", title: "MMA • Продвинутые", coach: "Александр Петров", people: "14 участников", color: "violet" },
  { time: "19:00", title: "Грэпплинг", coach: "Максим Волков", people: "10 участников", color: "orange" },
];

function App() {
  const [section, setSection] = useState&lt;Section&gt;("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [members, setMembers] = useState(initialMembers);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState("");
  const [newGroup, setNewGroup] = useState("MMA • Начинающие");
  const [notice, setNotice] = useState("");
  const [checked, setChecked] = useState&lt;string[]&gt;(["Артём Волков", "Даниил Смирнов"]);

  const filteredMembers = useMemo(() =&gt; members.filter(m =&gt;
    (m.name + " " + m.group).toLowerCase().includes(query.toLowerCase())
  ), [members, query]);

  const title = nav.find(n =&gt; n.id === section)?.label ?? "Обзор";
  const addMember = () =&gt; {
    if (!newName.trim()) return;
    setMembers([{ name: newName.trim(), group: newGroup, status: "Активен", joined: "22.12.2026" }, ...members]);
    setNewName(""); setShowAdd(false); setSection("members");
    setNotice("Участник добавлен");
    window.setTimeout(() =&gt; setNotice(""), 2600);
  };

  return (
    &lt;div className="app-shell"&gt;
      {mobileOpen &amp;&amp; &lt;button className="mobile-scrim" aria-label="Закрыть меню" onClick={() =&gt; setMobileOpen(false)} /&gt;}
      &lt;aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}&gt;
        &lt;div className="brand"&gt;
          &lt;div className="brand-mark"&gt;&lt;Activity size={21} strokeWidth={2.5}/&gt;&lt;/div&gt;
          &lt;div&gt;&lt;div className="brand-name"&gt;CLUBOS&lt;/div&gt;&lt;div className="brand-caption"&gt;CLUB MANAGEMENT&lt;/div&gt;&lt;/div&gt;
          &lt;button className="icon-btn close-menu" onClick={() =&gt; setMobileOpen(false)} aria-label="Закрыть"&gt;&lt;X size={18}/&gt;&lt;/button&gt;
        &lt;/div&gt;
        &lt;div className="club-switch"&gt;
          &lt;div className="club-avatar"&gt;N&lt;/div&gt;
          &lt;div className="club-info"&gt;&lt;strong&gt;Northside MMA&lt;/strong&gt;&lt;span&gt;Спортивный клуб&lt;/span&gt;&lt;/div&gt;
          &lt;ChevronDown size={16} className="muted"/&gt;
        &lt;/div&gt;
        &lt;div className="nav-label"&gt;РАБОЧЕЕ ПРОСТРАНСТВО&lt;/div&gt;
        &lt;nav className="nav-list"&gt;
          {nav.map(item =&gt; {
            const Icon = item.icon;
            return &lt;button key={item.id} className={`nav-item ${section === item.id ? "active" : ""}`} onClick={() =&gt; {setSection(item.id); setMobileOpen(false);}}&gt;
              &lt;Icon size={18}/&gt;&lt;span&gt;{item.label}&lt;/span&gt;{item.id === "attendance" &amp;&amp; &lt;span className="nav-dot"/&gt;}
            &lt;/button&gt;;
          })}
        &lt;/nav&gt;
        &lt;div className="sidebar-bottom"&gt;
          &lt;div className="help-card"&gt;&lt;div className="help-icon"&gt;&lt;CircleHelp size={17}/&gt;&lt;/div&gt;&lt;strong&gt;Нужна помощь?&lt;/strong&gt;&lt;p&gt;Здесь скоро появится центр поддержки CLUBOS.&lt;/p&gt;&lt;span&gt;Центр помощи &lt;ChevronRight size={13}/&gt;&lt;/span&gt;&lt;/div&gt;
          &lt;button className="nav-item"&gt;&lt;Settings size={18}/&gt;&lt;span&gt;Настройки&lt;/span&gt;&lt;/button&gt;
          &lt;div className="profile-row"&gt;&lt;div className="profile-avatar"&gt;АП&lt;/div&gt;&lt;div className="profile-meta"&gt;&lt;strong&gt;Алексей Петров&lt;/strong&gt;&lt;span&gt;Владелец клуба&lt;/span&gt;&lt;/div&gt;&lt;MoreHorizontal size={19} className="muted"/&gt;&lt;/div&gt;
        &lt;/div&gt;
      &lt;/aside&gt;

      &lt;main className="main-area"&gt;
        &lt;header className="topbar"&gt;
          &lt;button className="icon-btn menu-toggle" onClick={() =&gt; setMobileOpen(true)} aria-label="Открыть меню"&gt;&lt;Menu size={21}/&gt;&lt;/button&gt;
          &lt;div className="breadcrumbs"&gt;&lt;span&gt;Northside MMA&lt;/span&gt;&lt;ChevronRight size={14}/&gt;&lt;strong&gt;{title}&lt;/strong&gt;&lt;/div&gt;
          &lt;div className="top-actions"&gt;
            &lt;div className="search-box"&gt;&lt;Search size={16}/&gt;&lt;input placeholder="Поиск..." value={query} onChange={e =&gt; setQuery(e.target.value)}/&gt;&lt;kbd&gt;⌘ K&lt;/kbd&gt;&lt;/div&gt;
            &lt;button className="icon-btn notification-btn" aria-label="Уведомления"&gt;&lt;Bell size={19}/&gt;&lt;i/&gt;&lt;/button&gt;
            &lt;div className="top-avatar"&gt;АП&lt;/div&gt;
          &lt;/div&gt;
        &lt;/header&gt;

        &lt;div className="content"&gt;
          {section === "overview" &amp;&amp; &lt;Overview onNavigate={setSection} onAdd={() =&gt; setShowAdd(true)}/&gt;}
          {section === "members" &amp;&amp; &lt;Members members={filteredMembers} onAdd={() =&gt; setShowAdd(true)}/&gt;}
          {section === "groups" &amp;&amp; &lt;Groups/&gt;}
          {section === "schedule" &amp;&amp; &lt;Schedule/&gt;}
          {section === "attendance" &amp;&amp; &lt;Attendance checked={checked} setChecked={setChecked}/&gt;}
          {section === "coaches" &amp;&amp; &lt;Coaches/&gt;}
          {section === "payments" &amp;&amp; &lt;Payments/&gt;}
        &lt;/div&gt;
        &lt;footer className="footer"&gt;&lt;span&gt;© 2026 CLUBOS&lt;/span&gt;&lt;span&gt;&lt;span className="status-dot"/&gt; Все системы работают&lt;/span&gt;&lt;span&gt;Версия 0.1.0 · Демонстрационные данные&lt;/span&gt;&lt;/footer&gt;
      &lt;/main&gt;

      {showAdd &amp;&amp; &lt;div className="modal-backdrop" onClick={() =&gt; setShowAdd(false)}&gt;&lt;div className="modal" onClick={e =&gt; e.stopPropagation()}&gt;
        &lt;div className="modal-head"&gt;&lt;div&gt;&lt;h2&gt;Новый участник&lt;/h2&gt;&lt;p&gt;Добавьте спортсмена в ваш клуб&lt;/p&gt;&lt;/div&gt;&lt;button className="icon-btn" onClick={() =&gt; setShowAdd(false)}&gt;&lt;X size={19}/&gt;&lt;/button&gt;&lt;/div&gt;
        &lt;label&gt;Имя и фамилия&lt;input autoFocus value={newName} onChange={e =&gt; setNewName(e.target.value)} placeholder="Например, Иван Иванов"/&gt;&lt;/label&gt;
        &lt;label&gt;Группа&lt;select value={newGroup} onChange={e =&gt; setNewGroup(e.target.value)}&gt;&lt;option&gt;MMA • Начинающие&lt;/option&gt;&lt;option&gt;MMA • Продвинутые&lt;/option&gt;&lt;option&gt;Бокс • Юниоры&lt;/option&gt;&lt;option&gt;Грэпплинг&lt;/option&gt;&lt;/select&gt;&lt;/label&gt;
        &lt;div className="modal-actions"&gt;&lt;button className="btn-secondary" onClick={() =&gt; setShowAdd(false)}&gt;Отмена&lt;/button&gt;&lt;button className="btn-primary" onClick={addMember} disabled={!newName.trim()}&gt;&lt;Plus size={16}/> Добавить участника&lt;/button&gt;&lt;/div&gt;
      &lt;/div&gt;&lt;/div&gt;}
      {notice &amp;&amp; &lt;div className="toast"&gt;&lt;Check size={17}/&gt;{notice}&lt;/div&gt;}
    &lt;/div&gt;
  );
}

function PageHeading({eyebrow, title, description, action}: {eyebrow?: string; title: string; description: string; action?: React.ReactNode}) {
  return &lt;div className="page-heading"&gt;&lt;div&gt;{eyebrow &amp;&amp; &lt;div className="eyebrow"&gt;{eyebrow}&lt;/div&gt;}&lt;h1&gt;{title}&lt;/h1&gt;&lt;p&gt;{description}&lt;/p&gt;&lt;/div&gt;{action}&lt;/div&gt;;
}

function Overview({onNavigate, onAdd}: {onNavigate:(s:Section)=&gt;void; onAdd:()=&gt;void}) {
  return &lt;&gt;
    &lt;PageHeading eyebrow="ПОНЕДЕЛЬНИК, 22 ДЕКАБРЯ" title="Добро пожаловать, Алексей 👋" description="Вот что происходит в вашем клубе сегодня." action={&lt;button className="btn-primary" onClick={onAdd}&gt;&lt;Plus size={17}/> Добавить участника&lt;/button&gt;}/&gt;
    &lt;div className="stats-grid"&gt;
      &lt;Stat icon={&lt;Users/&gt;} label="Всего участников" value="128" delta="+12 за месяц" tone="blue"/&gt;
      &lt;Stat icon={&lt;CalendarDays/&gt;} label="Тренировок сегодня" value="4" delta="По расписанию" tone="violet"/&gt;
      &lt;Stat icon={&lt;ClipboardCheck/&gt;} label="Посещаемость" value="86%" delta="+4,2% к прошлой неделе" tone="green"/&gt;
      &lt;Stat icon={&lt;Wallet/&gt;} label="Активные абонементы" value="96" delta="75% от участников" tone="orange"/&gt;
    &lt;/div&gt;
    &lt;div className="dashboard-grid"&gt;
      &lt;section className="panel schedule-panel"&gt;
        &lt;div className="panel-heading"&gt;&lt;div&gt;&lt;h2&gt;Сегодняшние тренировки&lt;/h2&gt;&lt;p&gt;22 декабря · Понедельник&lt;/p&gt;&lt;/div&gt;&lt;button className="text-button" onClick={() =&gt; onNavigate("schedule")}&gt;Все тренировки &lt;ChevronRight size={15}/&gt;&lt;/button&gt;&lt;/div&gt;
        &lt;div className="session-list"&gt;{sessions.map(s =&gt; &lt;div className="session-row" key={s.time}&gt;&lt;div className="session-time"&gt;{s.time}&lt;/div&gt;&lt;div className={`session-line ${s.color}`}/&gt;&lt;div className="session-details"&gt;&lt;strong&gt;{s.title}&lt;/strong&gt;&lt;span&gt;{s.coach} · {s.people}&lt;/span&gt;&lt;/div&gt;&lt;span className="session-arrow"&gt;&lt;ChevronRight size={17}/&gt;&lt;/span&gt;&lt;/div&gt;)}&lt;/div&gt;
      &lt;/section&gt;
      &lt;section className="panel activity-panel"&gt;
        &lt;div className="panel-heading"&gt;&lt;div&gt;&lt;h2&gt;Активность клуба&lt;/h2&gt;&lt;p&gt;Последние события&lt;/p&gt;&lt;/div&gt;&lt;button className="icon-btn"&gt;&lt;MoreHorizontal size={19}/&gt;&lt;/button&gt;&lt;/div&gt;
        &lt;div className="activity-list"&gt;
          &lt;ActivityItem initials="АВ" color="lavender" title="Артём Волков" text="Отмечен на тренировке" time="10 минут назад"/&gt;
          &lt;ActivityItem initials="ДС" color="mint" title="Даниил Смирнов" text="Добавлен в группу MMA" time="1 час назад"/&gt;
          &lt;ActivityItem initials="МС" color="peach" title="Мария Соколова" text="Абонемент продлён" time="3 часа назад"/&gt;
          &lt;ActivityItem initials="ТИ" color="blue" title="Тимур Исмаилов" text="Посетил тренировку" time="Вчера"/&gt;
        &lt;/div&gt;
      &lt;/section&gt;
    &lt;/div&gt;
    &lt;div className="bottom-grid"&gt;
      &lt;section className="panel quick-panel"&gt;&lt;div className="panel-heading"&gt;&lt;div&gt;&lt;h2&gt;Быстрые действия&lt;/h2&gt;&lt;p&gt;Часто используемые функции&lt;/p&gt;&lt;/div&gt;&lt;/div&gt;&lt;div className="quick-actions"&gt;
        &lt;button onClick={onAdd}&gt;&lt;span className="quick-icon blue-bg"&gt;&lt;Users size={19}/&gt;&lt;/span&gt;&lt;strong&gt;Добавить участника&lt;/strong&gt;&lt;ChevronRight size={16}/&gt;&lt;/button&gt;
        &lt;button onClick={() =&gt; onNavigate("schedule")}&gt;&lt;span className="quick-icon violet-bg"&gt;&lt;CalendarDays size={19}/&gt;&lt;/span&gt;&lt;strong&gt;Создать тренировку&lt;/strong&gt;&lt;ChevronRight size={16}/&gt;&lt;/button&gt;
        &lt;button onClick={() =&gt; onNavigate("attendance")}&gt;&lt;span className="quick-icon green-bg"&gt;&lt;ClipboardCheck size={19}/&gt;&lt;/span&gt;&lt;strong&gt;Отметить посещаемость&lt;/strong&gt;&lt;ChevronRight size={16}/&gt;&lt;/button&gt;
      &lt;/div&gt;&lt;/section&gt;
      &lt;section className="tip-card"&gt;&lt;div className="tip-icon"&gt;&lt;ShieldCheck size={20}/&gt;&lt;/div&gt;&lt;div&gt;&lt;span&gt;СОВЕТ ДНЯ&lt;/span&gt;&lt;h3&gt;Держите расписание актуальным&lt;/h3&gt;&lt;p&gt;Участники смогут заранее планировать тренировки, а тренеры — видеть свою загрузку.&lt;/p&gt;&lt;/div&gt;&lt;/section&gt;
    &lt;/div&gt;
  &lt;/&gt;;
}

function Stat({icon,label,value,delta,tone}: {icon:React.ReactNode;label:string;value:string;delta:string;tone:string}) {
  return &lt;div className="stat-card"&gt;&lt;div className={`stat-icon ${tone}`}&gt;{icon}&lt;/div&gt;&lt;div className="stat-label"&gt;{label}&lt;/div&gt;&lt;div className="stat-value"&gt;{value}&lt;/div&gt;&lt;div className="stat-delta"&gt;{delta}&lt;/div&gt;&lt;/div&gt;;
}
function ActivityItem({initials,color,title,text,time}:{initials:string;color:string;title:string;text:string;time:string}) {
  return &lt;div className="activity-item"&gt;&lt;div className={`mini-avatar ${color}`}&gt;{initials}&lt;/div&gt;&lt;div className="activity-copy"&gt;&lt;strong&gt;{title}&lt;/strong&gt;&lt;span&gt;{text}&lt;/span&gt;&lt;/div&gt;&lt;time&gt;{time}&lt;/time&gt;&lt;/div&gt;;
}

function Members({members,onAdd}:{members:Member[];onAdd:()=&gt;void}) {
  return &lt;&gt;&lt;PageHeading eyebrow="УПРАВЛЕНИЕ КЛУБОМ" title="Участники" description="Все спортсмены, зарегистрированные в вашем клубе." action={&lt;button className="btn-primary" onClick={onAdd}&gt;&lt;Plus size={17}/> Добавить участника&lt;/button&gt;}/&gt;
    &lt;div className="stats-grid compact-stats"&gt;&lt;Stat icon={&lt;Users/&gt;} label="Всего участников" value="128" delta="В клубе" tone="blue"/&gt;&lt;Stat icon={&lt;Activity/&gt;} label="Активные" value="116" delta="90,6% состава" tone="green"/&gt;&lt;Stat icon={&lt;Clock3/&gt;} label="На паузе" value="12" delta="Временно не занимаются" tone="orange"/&gt;&lt;/div&gt;
    &lt;section className="panel table-panel"&gt;&lt;div className="panel-heading"&gt;&lt;div&gt;&lt;h2&gt;Список участников&lt;/h2&gt;&lt;p&gt;Показаны демонстрационные записи&lt;/p&gt;&lt;/div&gt;&lt;span className="count-pill"&gt;{members.length} записей&lt;/span&gt;&lt;/div&gt;
      &lt;div className="table-wrap"&gt;&lt;table&gt;&lt;thead&gt;&lt;tr&gt;&lt;th&gt;УЧАСТНИК&lt;/th&gt;&lt;th&gt;ГРУППА&lt;/th&gt;&lt;th&gt;СТАТУС&lt;/th&gt;&lt;th&gt;ДАТА ДОБАВЛЕНИЯ&lt;/th&gt;&lt;th&gt;&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;{members.map((m,i)=&gt;&lt;tr key={m.name}&gt;&lt;td&gt;&lt;div className="table-person"&gt;&lt;div className={`person-avatar avatar-${i%4}`}&gt;{m.name.split(" ").map(x=>x[0]).join("")}&lt;/div&gt;&lt;strong&gt;{m.name}&lt;/strong&gt;&lt;/div&gt;&lt;/td&gt;&lt;td&gt;{m.group}&lt;/td&gt;&lt;td&gt;&lt;span className={`status-pill ${m.status==="Активен"?"good":"paused"}`}&gt;&lt;i/&gt;{m.status}&lt;/span&gt;&lt;/td&gt;&lt;td&gt;{m.joined}&lt;/td&gt;&lt;td&gt;&lt;button className="icon-btn small"&gt;&lt;MoreHorizontal size={18}/&gt;&lt;/button&gt;&lt;/td&gt;&lt;/tr&gt;)}&lt;/tbody&gt;&lt;/table&gt;{members.length===0&amp;&amp;&lt;div className="empty-state"&gt;Ничего не найдено&lt;/div&gt;}&lt;/div&gt;
    &lt;/section&gt;
  &lt;/&gt;;
}

function Groups() {
  const groups = [{name:"MMA • Начинающие",coach:"Александр Петров",members:32,time:"Пн, Ср, Пт · 09:00"},{name:"MMA • Продвинутые",coach:"Александр Петров",members:28,time:"Пн, Ср, Пт · 17:00"},{name:"Бокс • Юниоры",coach:"Дмитрий Соколов",members:24,time:"Вт, Чт, Сб · 11:30"},{name:"Грэпплинг",coach:"Максим Волков",members:18,time:"Пн, Ср · 19:00"}];
  return &lt;&gt;&lt;PageHeading eyebrow="СТРУКТУРА КЛУБА" title="Группы" description="Управляйте тренировочными группами и их составом." action={&lt;button className="btn-primary" onClick={()=>alert("Создание групп подключим на следующем этапе.")}&gt;&lt;Plus size={17}/> Создать группу&lt;/button&gt;}/&gt;&lt;div className="group-grid"&gt;{groups.map((g,i)=&gt;&lt;div className="panel group-card" key={g.name}&gt;&lt;div className={`group-symbol symbol-${i}`}&gt;&lt;Dumbbell size={21}/&gt;&lt;/div&gt;&lt;span className="group-tag"&gt;ТРЕНИРОВОЧНАЯ ГРУППА&lt;/span&gt;&lt;h2&gt;{g.name}&lt;/h2&gt;&lt;div className="group-meta"&gt;&lt;UserRound size={15}/&gt;{g.coach}&lt;/div&gt;&lt;div className="group-meta"&gt;&lt;Users size={15}/&gt;{g.members} участников&lt;/div&gt;&lt;div className="group-footer"&gt;&lt;span&gt;&lt;CalendarDays size={15}/&gt;{g.time}&lt;/span&gt;&lt;button className="icon-btn small"&gt;&lt;ChevronRight size={18}/&gt;&lt;/button&gt;&lt;/div&gt;&lt;/div&gt;)}&lt;/div&gt;&lt;/&gt;;
}

function Schedule() {
  const [day,setDay] = useState(0);
  return &lt;&gt;&lt;PageHeading eyebrow="ПЛАНИРОВАНИЕ" title="Расписание" description="План тренировок и занятий вашего клуба." action={&lt;button className="btn-primary" onClick={()=>alert("Создание тренировок подключим на следующем этапе.")}&gt;&lt;Plus size={17}/> Новая тренировка&lt;/button&gt;}/&gt;
    &lt;section className="panel schedule-page"&gt;&lt;div className="calendar-toolbar"&gt;&lt;button className="icon-btn" onClick={()=>setDay(Math.max(0,day-1))}&gt;&lt;ChevronLeft size={18}/&gt;&lt;/button&gt;&lt;div&gt;&lt;strong&gt;{["22 декабря 2026","23 декабря 2026","24 декабря 2026"][day%3]}&lt;/strong&gt;&lt;span&gt;Демонстрационная неделя&lt;/span&gt;&lt;/div&gt;&lt;button className="icon-btn" onClick={()=>setDay((day+1)%3)}&gt;&lt;ChevronRight size={18}/&gt;&lt;/button&gt;&lt;button className="btn-secondary today-btn" onClick={()=>setDay(0)}&gt;Сегодня&lt;/button&gt;&lt;/div&gt;{sessions.map(s=&gt;&lt;div className="schedule-card" key={s.time}&gt;&lt;div className="schedule-card-time"&gt;{s.time}&lt;span&gt;60 мин&lt;/span&gt;&lt;/div&gt;&lt;div className={`schedule-color ${s.color}`}/&gt;&lt;div className="schedule-card-info"&gt;&lt;strong&gt;{s.title}&lt;/strong&gt;&lt;span&gt;{s.coach}&lt;/span&gt;&lt;/div&gt;&lt;div className="schedule-card-members"&gt;&lt;Users size={15}/&gt;{s.people}&lt;/div&gt;&lt;button className="icon-btn small"&gt;&lt;MoreHorizontal size={18}/&gt;&lt;/button&gt;&lt;/div&gt;)}&lt;/section&gt;
  &lt;/&gt;;
}

function Attendance({checked,setChecked}:{checked:string[];setChecked:(v:string[])=&gt;void}) {
  const people = ["Артём Волков","Даниил Смирнов","Марк Алиев","Илья Ковалёв","Тимур Хасанов","Никита Орлов"];
  const toggle=(name:string)=&gt;setChecked(checked.includes(name)?checked.filter(x=>x!==name):[...checked,name]);
  return &lt;&gt;&lt;PageHeading eyebrow="КОНТРОЛЬ ПОСЕЩАЕМОСТИ" title="Посещаемость" description="Отмечайте присутствие спортсменов на тренировках." action={&lt;button className="btn-primary" onClick={()=>alert("Отметки пока хранятся только в демонстрационной сессии.")}&gt;&lt;Check size={17}/> Сохранить отметки&lt;/button&gt;}/&gt;&lt;section className="panel attendance-panel"&gt;&lt;div className="panel-heading"&gt;&lt;div&gt;&lt;h2&gt;MMA • Начинающие&lt;/h2&gt;&lt;p&gt;22 декабря 2026 · 09:00 · Александр Петров&lt;/p&gt;&lt;/div&gt;&lt;span className="count-pill"&gt;{checked.length} из {people.length}&lt;/span&gt;&lt;/div&gt;{people.map((p,i)=&gt;&lt;button className="attendance-row" key={p} onClick={()=>toggle(p)}&gt;&lt;div className={`person-avatar avatar-${i%4}`}&gt;{p.split(" ").map(x=>x[0]).join("")}&lt;/div&gt;&lt;strong&gt;{p}&lt;/strong&gt;&lt;span className={`attendance-check ${checked.includes(p)?"selected":""}`}&gt;{checked.includes(p)&amp;&amp;&lt;Check size={15}/&gt;}&lt;/span&gt;&lt;/button&gt;)}&lt;/section&gt;&lt;/&gt;;
}

function Coaches() {
  const coaches=[["АП","Александр Петров","MMA · 2 группы"],["ДС","Дмитрий Соколов","Бокс · 1 группа"],["МВ","Максим Волков","Грэпплинг · 1 группа"]];
  return &lt;&gt;&lt;PageHeading eyebrow="КОМАНДА" title="Тренеры" description="Тренерский состав и закреплённые направления." action={&lt;button className="btn-primary" onClick={()=>alert("Добавление тренеров подключим позже.")}&gt;&lt;Plus size={17}/> Добавить тренера&lt;/button&gt;}/&gt;&lt;div className="coach-grid"&gt;{coaches.map((c,i)=&gt;&lt;div className="panel coach-card" key={c[1]}&gt;&lt;div className={`coach-avatar avatar-${i}`}&gt;{c[0]}&lt;/div&gt;&lt;h2&gt;{c[1]}&lt;/h2&gt;&lt;p&gt;{c[2]}&lt;/p&gt;&lt;span className="status-pill good"&gt;&lt;i/>Активен&lt;/span&gt;&lt;/div&gt;)}&lt;/div&gt;&lt;/&gt;;
}

function Payments() {
  return &lt;&gt;&lt;PageHeading eyebrow="ФИНАНСЫ" title="Абонементы и платежи" description="Следите за абонементами и учётом оплат."/&gt;&lt;div className="stats-grid"&gt;&lt;Stat icon={&lt;Wallet/&gt;} label="Активные абонементы" value="96" delta="Демонстрационные данные" tone="blue"/&gt;&lt;Stat icon={&lt;Clock3/&gt;} label="Скоро истекают" value="8" delta="В течение 7 дней" tone="orange"/&gt;&lt;Stat icon={&lt;Activity/&gt;} label="Учтено платежей" value="€ 4 280" delta="За текущий месяц" tone="green"/&gt;&lt;Stat icon={&lt;Users/&gt;} label="Требуют внимания" value="5" delta="Нужна проверка" tone="violet"/&gt;&lt;/div&gt;&lt;div className="panel coming-panel"&gt;&lt;div className="coming-icon"&gt;&lt;Wallet size={24}/&gt;&lt;/div&gt;&lt;h2&gt;Финансовый модуль в разработке&lt;/h2&gt;&lt;p&gt;Здесь появятся абонементы, история платежей и отчёты. Сейчас цифры выше — только пример интерфейса, реальные платежи не обрабатываются.&lt;/p&gt;&lt;/div&gt;&lt;/&gt;;
}

export default App;
