import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useParams, Link, useNavigate } from 'react-router-dom'
import '../styles/detail.css'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['customer', id],
    queryFn: () => window.api.fetchCustomerById(id),
    enabled: !!id
  })

  const deleteMutation = useMutation({
    mutationFn: (customerId) => window.api.deleteCustomer(customerId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] })
      navigate('/')
    }
  })

  if (isLoading) {
    return <p className="detail-loading">Carregando cliente...</p>
  }

  if (!data) {
    return <p className="detail-error">Cliente não encontrado</p>
  }

  return (
    <main className="detail-container">
      <Link to="/" className="detail-back">
        Voltar
      </Link>

      <h1 className="detail-title">Detalhes do cliente</h1>

      <article className="detail-card">
        <section className="detail-section">
          <p className="detail-name">{data.name}</p>

          <p>
            <strong>Email:</strong> {data.email}
          </p>

          {data.address && (
            <p>
              <strong>Endereço:</strong> {data.address}
            </p>
          )}

          {data.phone && (
            <p>
              <strong>Telefone:</strong> {data.phone}
            </p>
          )}

          <button
            className="detail-delete"
            onClick={() => deleteMutation.mutate(data._id)}
            disabled={deleteMutation.isPending}
          >
            {deleteMutation.isPending ? 'Deletando...' : 'Deletar cliente'}
          </button>
        </section>

        <section className="detail-section">
          <p>
            <strong>Cargo:</strong> {data.role}
          </p>
          <p>
            <strong>Status:</strong> {data.status ? 'ATIVO' : 'INATIVO'}
          </p>
        </section>
        <Link to={`/edit/${data._id}`} className="btn-primary">
          Editar
        </Link>
      </article>
    </main>
  )
}
