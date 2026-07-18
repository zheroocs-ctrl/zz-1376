import { useState } from "react";
import { Check, Phone, Loader2 } from "lucide-react";
import { useLang } from "../hooks/use-lang";
import { T, RESTAURANT } from "../lib/content";
import { useCreateReservation } from "../queries/reservations";
import { Reveal, WaveDivider } from "./reveal";

const empty = {
  name: "",
  email: "",
  phone: "",
  date: "",
  time: "19:00",
  guests: 2,
  notes: "",
};

export function Reservation() {
  const { t } = useLang();
  const create = useCreateReservation();
  const [form, setForm] = useState(empty);
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof form, v: string | number) =>
    setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    create.mutate(
      { ...form, guests: Number(form.guests), notes: form.notes || undefined },
      {
        onSuccess: () => {
          setDone(true);
          setForm(empty);
        },
      },
    );
  };

  const inputCls =
    "w-full rounded-sm border border-ink-3 bg-ink px-4 py-3 text-sm text-sand outline-none transition-colors focus:border-gold focus:ring-1 focus:ring-gold/40";
  const labelCls = "mb-1.5 block text-xs uppercase tracking-wider text-sand-dim";

  return (
    <section id="reservation" className="relative py-28 md:py-36">
      <div className="mx-auto grid max-w-[1200px] gap-14 px-6 md:grid-cols-2">
        <Reveal>
          <span className="eyebrow">{t(T.reservation.eyebrow)}</span>
          <h2 className="mt-4 font-display text-4xl font-semibold text-sand md:text-5xl">
            {t(T.reservation.title)}
          </h2>
          <div className="my-6 flex">
            <WaveDivider />
          </div>
          <p className="max-w-md text-base font-light leading-relaxed text-sand/80">
            {t(T.reservation.subtitle)}
          </p>

          <div className="mt-8 space-y-3">
            <a
              href={`tel:${RESTAURANT.phoneReservations.replace(/\s/g, "")}`}
              className="flex items-center gap-3 text-sand transition-colors hover:text-gold"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold">
                <Phone size={16} />
              </span>
              <span>
                <span className="block text-xs uppercase tracking-wider text-sand-dim">
                  {t({ ro: "Rezervări telefonice", en: "Phone reservations" })}
                </span>
                {RESTAURANT.phoneReservations}
              </span>
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-sm">
            <img
              src="/images/gallery-table.png"
              alt=""
              className="hidden aspect-[16/9] w-full object-cover md:block"
            />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="rounded-sm border border-ink-3 bg-ink-2/60 p-6 md:p-8">
            {done ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gold text-ink">
                  <Check size={30} />
                </div>
                <p className="max-w-xs text-base font-light leading-relaxed text-sand">
                  {t(T.reservation.success)}
                </p>
                <button
                  onClick={() => setDone(false)}
                  className="mt-6 text-sm text-gold hover:text-gold-bright"
                >
                  {t({ ro: "Fă altă rezervare", en: "Make another reservation" })}
                </button>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <div>
                  <label className={labelCls}>{t(T.reservation.name)}</label>
                  <input
                    required
                    className={inputCls}
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>{t(T.reservation.email)}</label>
                    <input
                      required
                      type="email"
                      className={inputCls}
                      value={form.email}
                      onChange={(e) => set("email", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{t(T.reservation.phone)}</label>
                    <input
                      required
                      className={inputCls}
                      value={form.phone}
                      onChange={(e) => set("phone", e.target.value)}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className={labelCls}>{t(T.reservation.date)}</label>
                    <input
                      required
                      type="date"
                      className={inputCls}
                      value={form.date}
                      onChange={(e) => set("date", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{t(T.reservation.time)}</label>
                    <input
                      required
                      type="time"
                      className={inputCls}
                      value={form.time}
                      onChange={(e) => set("time", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>{t(T.reservation.guests)}</label>
                    <input
                      required
                      type="number"
                      min={1}
                      max={30}
                      className={inputCls}
                      value={form.guests}
                      onChange={(e) => set("guests", e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className={labelCls}>{t(T.reservation.notes)}</label>
                  <textarea
                    rows={3}
                    className={inputCls}
                    value={form.notes}
                    onChange={(e) => set("notes", e.target.value)}
                  />
                </div>

                {create.isError && (
                  <p className="text-sm text-red-400">{t(T.reservation.error)}</p>
                )}

                <button
                  type="submit"
                  disabled={create.isPending}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-gold py-3.5 text-sm font-medium text-ink transition-colors hover:bg-gold-bright disabled:opacity-60"
                >
                  {create.isPending && <Loader2 className="animate-spin" size={16} />}
                  {create.isPending ? t(T.reservation.sending) : t(T.reservation.submit)}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
