import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Users, Briefcase, UserPlus, Handshake } from "lucide-react";

const mockStats = [
  {
    label: "Çalışanlar",
    value: 42,
    icon: Users,
    color: "bg-[var(--primary)] text-[var(--primary-foreground)]",
  },
  {
    label: "Açık Pozisyonlar",
    value: 7,
    icon: Briefcase,
    color: "bg-[var(--secondary)] text-[var(--secondary-foreground)]",
  },
  {
    label: "Adaylar",
    value: 18,
    icon: UserPlus,
    color: "bg-[var(--accent)] text-[var(--accent-foreground)]",
  },
];

const applications = [
  {
    name: "Ayşe Yılmaz",
    position: "Frontend Stajyer",
    date: "2025-08-01",
    status: "İnceleniyor",
  },
  {
    name: "Mehmet Demir",
    position: "Backend Stajyer",
    date: "2025-07-28",
    status: "Reddedildi",
  },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <div className="bg-[var(--primary)] p-6 rounded-2xl text-[var(--primary-foreground)] shadow-md">
        <h1 className="flex items-center justify-center gap-2 text-3xl font-bold">
          Hoşgeldiniz
          <Handshake className="w-8 h-8" />
        </h1>

        <p className="mt-2 text-sm opacity-80">
          Aday ve pozisyon yönetim paneline hoş geldiniz.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockStats.map((s) => {
          const Icon = s.icon;
          return (
            <Card
              key={s.label}
              className="p-6 flex flex-col justify-between hover:shadow-lg transition-shadow rounded-xl border border-[var(--muted)]"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${s.color}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <div className="text-sm text-[var(--muted-foreground)]">
                    {s.label}
                  </div>
                  <div className="text-3xl font-semibold mt-1">{s.value}</div>
                </div>
              </div>
              <Button variant="outline" className="mt-4 w-full">
                Detay
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="overflow-x-auto p-6 border border-[var(--muted)]">
        <h2 className="text-lg font-semibold mb-4">Son Başvurular</h2>
        <table className="w-full text-left min-w-[500px]">
          <thead className="text-sm text-[var(--muted-foreground)] border-b border-[var(--muted)]">
            <tr>
              <th className="py-2">İsim</th>
              <th>Pozisyon</th>
              <th>Tarih</th>
              <th>Durum</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app, idx) => (
              <tr key={idx} className="odd:bg-white even:bg-[var(--muted)]">
                <td className="py-2 font-medium">{app.name}</td>
                <td>{app.position}</td>
                <td>{app.date}</td>
                <td>
                  {app.status === "İnceleniyor" && (
                    <Badge className="bg-yellow-100 text-yellow-800">
                      İnceleniyor
                    </Badge>
                  )}
                  {app.status === "Reddedildi" && (
                    <Badge className="bg-[var(--destructive)] text-[var(--destructive-foreground)]">
                      Reddedildi
                    </Badge>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
