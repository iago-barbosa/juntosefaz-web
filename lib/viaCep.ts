export type ZipAddress = {
  street: string;
  neighborhood: string;
  city: string;
  state: string;
};

type ViaCepResponse = {
  logradouro: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean | string;
};

export async function fetchAddressByZip(
  zip: string,
): Promise<ZipAddress | null> {
  const digits = zip.replace(/\D/g, "");
  const res = await fetch(`https://viacep.com.br/ws/${digits}/json`);
  if (!res.ok) throw new Error("Falha ao consultar o CEP");

  const data: ViaCepResponse = await res.json();
  if (data.erro) return null;

  return {
    street: data.logradouro,
    neighborhood: data.bairro,
    city: data.localidade,
    state: data.uf,
  };
}
