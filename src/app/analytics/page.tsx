"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Layers,
  ShieldAlert,
  Users,
} from "lucide-react";

type TabKey = "dashboard" | "tasks" | "risks" | "team";

interface TaskItem {
  id: number;
  title: string;
  details: string;
  dept: string;
  assignees: string[];
  priority: "Critical" | "High" | "Medium" | "Low";
  deadline: string;
  overdueDays: number;
  status: "В роботі" | "Прострочено" | "На паузі" | "Виконано";
}

interface RiskItem {
  id: string;
  title: string;
  category: string;
  probability: number;
  impact: number;
  mitigation: string;
  owner: string;
  status: "Активний" | "Контролюється" | "Закритий";
}

const INITIAL_TASKS: TaskItem[] = [
  {
    id: 1,
    title: "До кінця тижня маємо віддати замовлення по тендерам",
    details:
      "Тендера Укрзалізниця, Укр Газ. Оперативна поліграфія планівник повторити наклад 50 шт, 6 книжок до друку.",
    dept: "Менеджери",
    assignees: [
      "Адміністратор",
      "Іванюк Вадим Олександрович",
      "Костенюк Наталія Анатоліївна",
    ],
    priority: "Critical",
    deadline: "27.12.2026",
    overdueDays: 4,
    status: "В роботі",
  },
  {
    id: 2,
    title: "Ремонтник замовлення журналів",
    details: "Технічне обслуговування та налаштування під тираж журналів.",
    dept: "Технолог",
    assignees: ["Іванюк Вадим Олександрович"],
    priority: "High",
    deadline: "—",
    overdueDays: 0,
    status: "В роботі",
  },
];

const INITIAL_RISKS: RiskItem[] = [
  {
    id: "R-01",
    title: "Затримка постачання паперу/картону під тендерні замовлення",
    category: "Постачання",
    probability: 3,
    impact: 5,
    mitigation: "Резервний постачальник + буфер 3 дні",
    owner: "Менеджери",
    status: "Активний",
  },
  {
    id: "R-02",
    title: "Простої обладнання / потреба в терміновому ремонті",
    category: "Обладнання",
    probability: 3,
    impact: 4,
    mitigation: "Планове ТО та контракт із сервісом",
    owner: "Технолог",
    status: "Активний",
  },
];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("dashboard");
  const [deptFilter, setDeptFilter] = useState<string>("Усі");

  const stats = useMemo(() => {
    const total = INITIAL_TASKS.length;
    const inProgress = INITIAL_TASKS.filter((t) => t.status === "В роботі").length;
    const overdue = INITIAL_TASKS.filter((t) => t.overdueDays > 0).length;
    const onTimePct = total > 0 ? Math.round(((total - overdue) / total) * 100) : 100;
    const avgOverdue =
      overdue > 0
        ? (
            INITIAL_TASKS.filter((t) => t.overdueDays > 0).reduce(
              (acc, t) => acc + t.overdueDays,
              0
            ) / overdue
          ).toFixed(1)
        : "0.0";
    const highRisks = INITIAL_RISKS.filter((r) => r.probability * r.impact >= 12).length;
    return { total, inProgress, overdue, onTimePct, avgOverdue, highRisks };
  }, []);

  const filteredTasks = useMemo(() => {
    if (deptFilter === "Усі") return INITIAL_TASKS;
    return INITIAL_TASKS.filter((t) => t.dept === deptFilter);
  }, [deptFilter]);

  const teamWorkload = useMemo(() => {
    const map = new Map<string, { total: number; overdue: number }>();
    for (const t of INITIAL_TASKS) {
      for (const person of t.assignees) {
        const cur = map.get(person) || { total: 0, overdue: 0 };
        cur.total += 1;
        if (t.overdueDays > 0) cur.overdue += 1;
        map.set(person, cur);
      }
    }
    return Array.from(map.entries()).map(([name, data]) => ({ name, ...data }));
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF8F4] text-[#141619] py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="mb-8 pb-6 border-b border-[#E6DECE] flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#9F7E42] block mb-2">
              PMBOK 8 · Delivery &amp; Measurement
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#141619]">
              Управлінська аналітика виробництва
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "dashboard", label: "Дашборд", icon: Activity },
                { key: "tasks", label: "Реєстр задач", icon: Layers },
                { key: "risks", label: "Ризики", icon: ShieldAlert },
                { key: "team", label: "Команда", icon: Users },
              ] as const
            ).map(({ key, label, icon: Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-sans font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-[#1E4D5C] text-white shadow-sm"
                      : "bg-white text-slate-700 border border-[#E6DECE] hover:border-[#9F7E42]"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white border border-[#E6DECE] rounded-xl p-4">
            <span className="text-[11px] text-slate-500 block">Всього задач</span>
            <span className="font-serif text-2xl font-semibold text-[#1E4D5C] mt-1 block">
              {stats.total}
            </span>
          </div>
          <div className="bg-white border border-[#E6DECE] rounded-xl p-4">
            <span className="text-[11px] text-slate-500 block">В роботі</span>
            <span className="font-serif text-2xl font-semibold text-[#141619] mt-1 block">
              {stats.inProgress}
            </span>
          </div>
          <div className="bg-white border border-[#E6DECE] rounded-xl p-4">
            <span className="text-[11px] text-slate-500 block">Прострочено</span>
            <span className="font-serif text-2xl font-semibold text-red-700 mt-1 block">
              {stats.overdue}
            </span>
          </div>
          <div className="bg-white border border-[#E6DECE] rounded-xl p-4">
            <span className="text-[11px] text-slate-500 block">On-Time %</span>
            <span className="font-serif text-2xl font-semibold text-emerald-700 mt-1 block">
              {stats.onTimePct}%
            </span>
          </div>
          <div className="bg-white border border-[#E6DECE] rounded-xl p-4">
            <span className="text-[11px] text-slate-500 block">Сер. прострочення</span>
            <span className="font-serif text-2xl font-semibold text-[#141619] mt-1 block">
              {stats.avgOverdue} дн.
            </span>
          </div>
          <div className="bg-white border border-[#E6DECE] rounded-xl p-4">
            <span className="text-[11px] text-slate-500 block">Високі ризики</span>
            <span className="font-serif text-2xl font-semibold text-amber-700 mt-1 block">
              {stats.highRisks}
            </span>
          </div>
        </div>

        {/* TAB 1: DASHBOARD */}
        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E6DECE] rounded-xl p-6">
              <h2 className="font-serif text-xl text-[#141619] mb-4">
                Завантаження по відділах
              </h2>
              <div className="space-y-4">
                {["Менеджери", "Технолог", "Виробництво / Цех", "Дизайн / Додрук"].map(
                  (dept) => {
                    const count = INITIAL_TASKS.filter((t) => t.dept === dept).length;
                    const pct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                    return (
                      <div key={dept}>
                        <div className="flex justify-between text-xs font-sans mb-1">
                          <span className="text-slate-700 font-medium">{dept}</span>
                          <span className="text-slate-500">{count} задач ({pct}%)</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#1E4D5C] rounded-full transition-all duration-500"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            <div className="bg-white border border-[#E6DECE] rounded-xl p-6">
              <h2 className="font-serif text-xl text-[#141619] mb-4">
                Критичні сигнали (SLA &amp; Ризики)
              </h2>
              <div className="space-y-3">
                {INITIAL_TASKS.filter((t) => t.overdueDays > 0).map((t) => (
                  <div
                    key={t.id}
                    className="p-3.5 rounded-lg bg-red-50 border border-red-200 flex items-start gap-3"
                  >
                    <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-red-900">{t.title}</p>
                      <p className="text-xs text-red-700 mt-0.5">
                        Відділ: {t.dept} · Прострочення: {t.overdueDays} дн.
                      </p>
                    </div>
                  </div>
                ))}
                {INITIAL_RISKS.filter((r) => r.probability * r.impact >= 12).map((r) => (
                  <div
                    key={r.id}
                    className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 flex items-start gap-3"
                  >
                    <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-amber-900">
                        {r.id}: {r.title}
                      </p>
                      <p className="text-xs text-amber-700 mt-0.5">
                        Рівень ризику: {r.probability * r.impact} · План: {r.mitigation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TASKS */}
        {activeTab === "tasks" && (
          <div className="bg-white border border-[#E6DECE] rounded-xl overflow-hidden">
            <div className="p-4 border-b border-[#E6DECE] flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif text-xl text-[#141619]">Реєстр задач і дедлайнів</h2>
              <div className="flex gap-2">
                {["Усі", "Менеджери", "Технолог"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDeptFilter(d)}
                    className={`px-3 py-1.5 rounded-md text-xs font-sans cursor-pointer ${
                      deptFilter === d
                        ? "bg-[#1E4D5C] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs font-sans">
                <thead>
                  <tr className="bg-[#1E4D5C] text-white">
                    <th className="p-3">№</th>
                    <th className="p-3">Задача</th>
                    <th className="p-3">Відділ</th>
                    <th className="p-3">Пріоритет</th>
                    <th className="p-3">Дедлайн</th>
                    <th className="p-3">SLA</th>
                    <th className="p-3">Статус</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTasks.map((t) => (
                    <tr key={t.id} className="border-b border-slate-100 hover:bg-slate-50">
                      <td className="p-3 font-medium">{t.id}</td>
                      <td className="p-3">
                        <div className="font-medium text-slate-900">{t.title}</div>
                        {t.details && (
                          <div className="text-slate-500 mt-0.5 line-clamp-1">{t.details}</div>
                        )}
                      </td>
                      <td className="p-3">{t.dept}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-medium">
                          {t.priority}
                        </span>
                      </td>
                      <td className="p-3">{t.deadline}</td>
                      <td className="p-3">
                        {t.overdueDays > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-red-100 text-red-800 font-medium">
                            <Clock className="w-3 h-3" /> +{t.overdueDays} дн.
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-medium">
                            <CheckCircle2 className="w-3 h-3" /> Вчасно
                          </span>
                        )}
                      </td>
                      <td className="p-3">{t.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: RISKS */}
        {activeTab === "risks" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INITIAL_RISKS.map((r) => {
              const score = r.probability * r.impact;
              return (
                <div
                  key={r.id}
                  className="bg-white border border-[#E6DECE] rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-semibold text-[#9F7E42]">
                        {r.id} · {r.category}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded text-xs font-semibold ${
                          score >= 12
                            ? "bg-red-100 text-red-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        Рівень: {score} ({r.probability}×{r.impact})
                      </span>
                    </div>
                    <h3 className="font-serif text-lg text-[#141619] mb-2">{r.title}</h3>
                    <p className="text-xs text-slate-600">
                      <span className="font-semibold">План реагування:</span> {r.mitigation}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between text-xs text-slate-500">
                    <span>Власник: {r.owner}</span>
                    <span>Статус: {r.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 4: TEAM */}
        {activeTab === "team" && (
          <div className="bg-white border border-[#E6DECE] rounded-xl p-6">
            <h2 className="font-serif text-xl text-[#141619] mb-4">
              Навантаження команди
            </h2>
            <div className="space-y-4">
              {teamWorkload.map((m) => (
                <div
                  key={m.name}
                  className="p-4 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                >
                  <span className="font-medium text-sm text-slate-900">{m.name}</span>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="text-slate-600">Всього задач: {m.total}</span>
                    <span
                      className={`font-medium ${
                        m.overdue > 0 ? "text-red-700" : "text-emerald-700"
                      }`}
                    >
                      Прострочено: {m.overdue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
