output "eks_cluster_name" {
  value = module.eks.cluster_name
}
output "ecr_api_url" {
  value = aws_ecr_repository.api.repository_url
}
output "ecr_web_url" {
  value = aws_ecr_repository.web.repository_url
}
output "rds_endpoint" {
  value = aws_db_instance.postgres.endpoint
}
output "github_actions_role_arn" {
  value = aws_iam_role.github_actions.arn
}
output "route53_name_servers" {
  value = aws_route53_zone.main.name_servers
}
