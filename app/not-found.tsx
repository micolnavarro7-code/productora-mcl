import { Button, Claqueta } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
      <Claqueta className="mb-10 w-full" />
      <p className="font-display text-[7rem] leading-none text-mostaza sm:text-[10rem]">
        404
      </p>
      <h1 className="font-display text-3xl text-blanco sm:text-4xl">
        Esta función no está en cartel
      </h1>
      <p className="mt-3 max-w-md px-6 text-gris">
        La página que buscas no existe o se ha retirado del escenario. Vuelve al
        inicio y sigue el espectáculo.
      </p>
      <div className="mt-8">
        <Button href="/" variant="mostaza">
          Volver al inicio
        </Button>
      </div>
      <Claqueta className="mt-10 w-full" />
    </div>
  );
}
