# RBAC & Helm TIL — Access and Delivery Lab

SolidJS + Vite 기반 한국어 학습 SPA입니다. EKS RBAC, Spring Security, JWT/Serverless 접근 제어, Helm과 AWS Load Balancer Controller를 다룹니다.

## Topics
- EKS: IAM 인증, EKS Access Entry, Kubernetes Role/ClusterRole/Binding
- Spring Security: URL 인가, Method Security, RBAC/ABAC
- JWT / Serverless: 토큰 검증, Supabase Auth/RLS, API Gateway/Lambda Authorizer
- Helm: Chart, values, Release, upgrade/rollback
- AWS Load Balancer Controller: Ingress → ALB, Service → NLB, IAM/IRSA, subnet tags

## Local development
Node.js 24+ and npm are required.
\`\`\`bash
npm install
npm run dev
npm run build
npm run preview
\`\`\`

## GitHub Pages
The workflow at \`.github/workflows/deploy.yml\` builds and deploys \`dist/\` on pushes to \`main\` or manual dispatch.
1. Open Settings → Pages.
2. Set Build and deployment → Source to **GitHub Actions**.
3. Push to main or run **Deploy Solid SPA to GitHub Pages** from Actions.
4. Vite project base is \`/RBAC-helm-TIL/\`.

The workflow uses Node.js 24, npm caching, build-output assertions, least-privilege permissions and deployment concurrency. No repository secrets are required.

## Security notes
- EKS IAM authentication and Kubernetes authorization are separate.
- Validate JWT signature, issuer, audience and expiry before trusting claims.
- Supabase publishable/anon keys are not a user's access token. Keep service-role/secret keys server-side; enforce row access with RLS.
- Helm examples are learning snippets. Verify chart/CRD/IAM/EKS compatibility and subnet tags before production use.

## Official references
- [Kubernetes RBAC](https://kubernetes.io/docs/reference/access-authn-authz/rbac/)
- [EKS Access Entries](https://docs.aws.amazon.com/eks/latest/userguide/access-entries.html)
- [Spring Method Security](https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html)
- [Helm](https://helm.sh/docs/)
- [AWS Load Balancer Controller](https://docs.aws.amazon.com/eks/latest/userguide/aws-load-balancer-controller.html)
- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security)
