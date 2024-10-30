
interface Estabelecimento {
    codigo_cnes: number;
    numero_cnpj_entidade: string;
    nome_razao_social: string;
    nome_fantasia: string;
    natureza_organizacao_entidade: string | null;
    tipo_gestao: string;
    descricao_nivel_hierarquia: string | null;
    descricao_esfera_administrativa: string | null;
    codigo_tipo_unidade: number;
    codigo_cep_estabelecimento: string;
    endereco_estabelecimento: string;
    numero_estabelecimento: string;
    bairro_estabelecimento: string;
    numero_telefone_estabelecimento: string | null;
    lat: number;
    long: number;
    endereco_email_estabelecimento: string | null;
    numero_cnpj: string | null;
    codigo_identificador_turno_atendimento: string;
    descricao_turno_atendimento: string;
    estabelecimento_faz_atendimento_ambulatorial_sus: string;
    codigo_estabelecimento_saude: string;
    codigo_uf: number;
    codigo_municipio: number;
    descricao_natureza_juridica_estabelecimento: string;
    codigo_motivo_desabilitacao_estabelecimento: string | null;
    estabelecimento_possui_centro_cirurgico: number;
    estabelecimento_possui_centro_obstetrico: number;
    estabelecimento_possui_centro_neonatal: number;
    estabelecimento_possui_atendimento_hospitalar: number;
    estabelecimento_possui_servico_apoio: number;
    estabelecimento_possui_atendimento_ambulatorial: number;
    codigo_atividade_ensino_unidade: string;
    codigo_natureza_organizacao_unidade: string | null;
    codigo_nivel_hierarquia_unidade: string | null;
    codigo_esfera_administrativa_unidade: string | null;
  }
 

  // estabelecimento-interface.ts
export interface EstabelecimentosData {
  // properties and methods of the interface
  estabelecimentos: Estabelecimento[];
}