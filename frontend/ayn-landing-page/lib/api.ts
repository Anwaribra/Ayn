// API client for Horus Engine Platform

import { getAIProviderFetchHeaders } from "./ai-provider-preference"
import { log } from "./logger"

// Use relative /api path so requests go through Next.js rewrites (same-origin, no CORS).
// The rewrite in next.config.mjs proxies /api/* to the configured backend URL.
const API_BASE_URL = "/api"

/**
 * An API failure with the HTTP status kept separate from the message.
 * `message` is only ever a human-readable detail the backend chose to send.
 */
export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

class ApiClient {
  private getToken(): string | null {
    return null
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const headers: HeadersInit = {
      ...getAIProviderFetchHeaders(),
      "Content-Type": "application/json",
      ...options.headers,
    }

    const fullUrl = `${API_BASE_URL}${endpoint}`
    log(`[API Request] ${options.method || "GET"} ${fullUrl}`)

    const response = await fetch(fullUrl, {
      ...options,
      headers,
      credentials: "include",
    })

    if (!response.ok) {
      log(`[API Error] ${response.status} ${response.statusText} for ${fullUrl}`)
      // A wrong password on the login or signup call is an answer, not an expired session.
      // Redirecting here reloads /login and wipes the error the user needs to read.
      const isCredentialCall = endpoint === "/auth/login" || endpoint === "/auth/register"
      if (response.status === 401 && !isCredentialCall) {
        localStorage.removeItem("user")
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("auth:unauthorized"))
          window.location.assign("/login")
        }
      }
      // Only a structured detail from the backend is a message. Anything else - an HTML
      // error page from a proxy, an empty body, a truncated stream - is not, and is never
      // shown to anyone. The status alone decides what the UI says.
      const errorBody = await response.text().catch(() => "")
      let detail = ""
      try {
        const parsed = JSON.parse(errorBody)
        const candidate = parsed?.detail ?? parsed?.message ?? parsed?.error
        detail = typeof candidate === "string" ? candidate : ""
      } catch {
        detail = ""
      }
      log(`[API Error Detail] ${response.status} ${detail || "(no structured detail)"}`)
      throw new ApiError(detail, response.status)
    }

    return response.json()
  }

  // Auth
  async login(email: string, password: string) {
    const response = await this.request<{
      user: import("./types").User
      access_token: string
      token_type: string
    }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    })
    localStorage.setItem("user", JSON.stringify(response.user))
    return response
  }

  async register(data: {
    name: string
    email: string
    password: string
    role?: string | null
    institutionId?: string | null
  }) {
    const response = await this.request<{
      user: import("./types").User
      access_token: string
      token_type: string
    }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    })
    localStorage.setItem("user", JSON.stringify(response.user))
    return response
  }

  async logout() {
    await this.request("/auth/logout", { method: "POST" }).catch(() => { })
    localStorage.removeItem("user")
  }

  async getCurrentUser() {
    return this.request<import("./types").User>("/auth/me")
  }

  async updateUser(data: { name?: string }) {
    return this.request<import("./types").User>("/auth/me", {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  async setupInstitution() {
    return this.request("/auth/setup-institution", {
      method: "POST",
    })
  }

  // Dashboard
  async getDashboardMetrics() {
    return this.request<import("./types").DashboardMetrics>("/dashboard/metrics")
  }

  // Analytics
  async getAnalytics(periodDays?: number | null) {
    const query = periodDays != null ? `?period=${periodDays}` : ""
    return this.request<any>(`/analytics${query}`)
  }

  async downloadAnalyticsReportPdf(periodDays?: number | null) {
    const query = periodDays != null ? `?period=${periodDays}` : ""
    const response = await fetch(`${API_BASE_URL}/analytics/export/pdf${query}`, {
      credentials: "include",
    })
    if (!response.ok) throw new Error("Download failed")
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ayn-analytics-report-${periodDays ?? 'all'}.pdf`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  // Institutions
  async getInstitutions() {
    return this.request<import("./types").Institution[]>("/institutions")
  }

  async getInstitution(id: string) {
    return this.request<import("./types").Institution>(`/institutions/${id}`)
  }

  async createInstitution(data: { name: string; description?: string }) {
    return this.request<import("./types").Institution>("/institutions", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateInstitution(id: string, data: { name?: string; description?: string }) {
    return this.request<import("./types").Institution>(`/institutions/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async assignUserToInstitution(institutionId: string, userId: string) {
    return this.request(`/institutions/${institutionId}/users`, {
      method: "POST",
      body: JSON.stringify({ userId }),
    })
  }

  async linkStandardToInstitution(institutionId: string, standardId: string) {
    return this.request(`/institutions/${institutionId}/standards`, {
      method: "POST",
      body: JSON.stringify({ standardId }),
    })
  }

  // Standards
  async getStandards() {
    return this.request<import("./types").Standard[]>("/standards")
  }

  async getStandard(id: string) {
    return this.request<import("./types").Standard>(`/standards/${id}`)
  }

  async getStandardCoverage(standardId: string) {
    return this.request<{
      standardId: string
      totalCriteria: number
      coveredCriteria: number
      coveragePct: number
    }>(`/standards/${standardId}/coverage`)
  }

  async getBatchCoverage() {
    return this.request<{
      standardId: string
      totalCriteria: number
      coveredCriteria: number
      coveragePct: number
    }[]>(`/standards/coverage/batch`)
  }

  async createStandard(data: {
    title: string;
    description?: string;
    code?: string;
    category?: string;
    region?: string;
    icon?: string;
    color?: string;
    features?: string[];
    estimatedSetup?: string;
  }) {
    return this.request<import("./types").Standard>("/standards", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateStandard(id: string, data: { title?: string; description?: string }) {
    return this.request<import("./types").Standard>(`/standards/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  async importStandardFromDocument(data: { text: string }) {
    return this.request<import("./types").Standard>("/standards/import", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async analyzeStandard(standardId: string, evidenceIds?: string[], forceReanalyze?: boolean) {
    return this.request<{ status: string; message: string }>(`/standards/${standardId}/analyze`, {
      method: "POST",
      body: JSON.stringify({
        evidence_ids: evidenceIds,
        force_reanalyze: forceReanalyze || false
      })
    })
  }

  async getStandardMappingsStatus(standardId: string) {
    return this.request<{ status: string; mapped: number; total: number }>(`/standards/${standardId}/mappings/status`)
  }

  async getBatchMappingsStatus() {
    return this.request<{ standardId: string; status: string; mapped: number; total: number }[]>(`/standards/mappings-status/batch`)
  }

  async getStandardMappings(standardId: string) {
    return this.request<any>(`/standards/${standardId}/mappings`)
  }

  async importStandardPDF(file: File) {
    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch(`${API_BASE_URL}/standards/import-pdf`, {
      method: "POST",
      credentials: "include",
      headers: { ...getAIProviderFetchHeaders() },
      body: formData,
    })

    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem("user")
        if (typeof window !== "undefined") {
          window.dispatchEvent(new CustomEvent("auth:unauthorized"))
          window.location.assign("/login")
        }
      }
      const error = await response.json().catch(() => ({ detail: "PDF Import failed" }))
      throw new Error(error.detail || "PDF Import failed")
    }

    return response.json()
  }

  // Criteria
  async getCriteria(standardId: string) {
    return this.request<import("./types").Criterion[]>(`/standards/${standardId}/criteria`)
  }

  async createCriterion(standardId: string, data: { title: string; description?: string }) {
    return this.request<import("./types").Criterion>(`/standards/${standardId}/criteria`, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateCriterion(criterionId: string, data: { title?: string; description?: string }) {
    return this.request<import("./types").Criterion>(`/standards/criteria/${criterionId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  }

  // Evidence
  async getEvidence() {
    return this.request<import("./types").Evidence[]>("/evidence")
  }

  async getEvidenceItem(id: string) {
    return this.request<import("./types").Evidence>(`/evidence/${id}`)
  }

  async getEvidenceSignedUrl(id: string) {
    return this.request<{ url: string; expiresIn: number }>(`/evidence/${id}/signed-url`)
  }

  async uploadEvidence(file: File) {
    const formData = new FormData()
    formData.append("file", file)

    const response = await fetch(`${API_BASE_URL}/evidence/upload`, {
      method: "POST",
      credentials: "include",
      headers: { ...getAIProviderFetchHeaders() },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "Upload failed" }))
      throw new Error(error.detail || "Upload failed")
    }

    return response.json()
  }

  async attachEvidence(evidenceId: string, criterionId: string) {
    return this.request(`/evidence/${evidenceId}/attach`, {
      method: "POST",
      body: JSON.stringify({ criterionId }),
    })
  }

  async deleteEvidence(id: string) {
    return this.request(`/evidence/${id}`, { method: "DELETE" })
  }

  async getArchivedEvidence() {
    return this.request<any[]>("/evidence/archive/list")
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // PLATFORM STATE APIs (Modules WRITE)
  // ═══════════════════════════════════════════════════════════════════════════

  async recordFileUpload(fileId: string, name: string, type: string, size: number) {
    return this.request("/state/files", {
      method: "POST",
      body: JSON.stringify({ fileId, name, file_type: type, size }),
    })
  }

  async recordFileAnalysis(fileId: string, standards: string[], documentType?: string, clauses?: string[], confidence?: number) {
    return this.request(`/state/files/${fileId}/analyze`, {
      method: "POST",
      body: JSON.stringify({ standards, document_type: documentType, clauses, confidence }),
    })
  }

  async recordEvidenceCreated(evidenceId: string, title: string, type: string, criteriaRefs?: string[]) {
    return this.request("/state/evidence", {
      method: "POST",
      body: JSON.stringify({ evidence_id: evidenceId, title, ev_type: type, criteria_refs: criteriaRefs }),
    })
  }

  async recordEvidenceLinked(evidenceId: string, fileIds: string[]) {
    return this.request(`/state/evidence/${evidenceId}/link`, {
      method: "POST",
      body: JSON.stringify({ file_ids: fileIds }),
    })
  }

  async recordGapDefined(gapId: string, standard: string, clause: string, description: string, severity?: string) {
    return this.request("/state/gaps", {
      method: "POST",
      body: JSON.stringify({ gap_id: gapId, standard, clause, description, severity }),
    })
  }

  async recordGapAddressed(gapId: string, evidenceId: string) {
    return this.request(`/state/gaps/${gapId}/address`, {
      method: "POST",
      body: JSON.stringify({ evidence_id: evidenceId }),
    })
  }

  async recordGapClosed(gapId: string) {
    return this.request(`/state/gaps/${gapId}/close`, {
      method: "POST",
    })
  }

  async recordMetricUpdate(metricId: string, name: string, value: number, sourceModule: string) {
    return this.request("/state/metrics", {
      method: "POST",
      body: JSON.stringify({ metric_id: metricId, name, value, source_module: sourceModule }),
    })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // STATE READ APIs (Horus READS)
  // ═══════════════════════════════════════════════════════════════════════════

  async getStateSummary() {
    return this.request<import("./types").StateSummary>("/state/summary")
  }

  async getStateFiles() {
    return this.request<import("./types").PlatformFile[]>("/state/files")
  }

  async getStateEvidence() {
    return this.request<import("./types").PlatformEvidence[]>("/state/evidence")
  }

  async getStateGaps() {
    return this.request<import("./types").PlatformGap[]>("/state/gaps")
  }

  async getStateMetrics() {
    return this.request<import("./types").PlatformMetric[]>("/state/metrics")
  }

  async getStateEvents(limit?: number) {
    return this.request<import("./types").PlatformEvent[]>(`/state/events?limit=${limit || 50}`)
  }

  async getWorkflows() {
    return this.request<any[]>("/state/workflows")
  }

  async createWorkflowDefinition(data: {
    name: string
    description?: string
    status?: string
    trigger?: string
    icon?: string
    color?: string
    bg?: string
  }) {
    return this.request<any>("/state/workflows", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateWorkflowDefinition(workflowId: string, data: {
    name?: string
    description?: string
    status?: string
    trigger?: string
    icon?: string
    color?: string
    bg?: string
  }) {
    return this.request<any>(`/state/workflows/${workflowId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // COMPLIANCE APIs
  // ═══════════════════════════════════════════════════════════════════════════

  async getCommandCenter() {
    return this.request<import("./types").CommandCenter>("/compliance/command-center")
  }

  async getReviewQueue() {
    return this.request<import("./types").ReviewQueueItem[]>("/compliance/review-queue")
  }

  async decideReview(mappingId: string, data: {
    decision: "approve" | "reject" | "edit"
    note?: string
    statusOverride?: string
    evidenceIdOverride?: string
  }) {
    return this.request<{
      mappingId: string
      decision: "approve" | "reject" | "edit"
      status: string
      reviewedAt: string
    }>(`/compliance/review-queue/${mappingId}/decision`, {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async getActionPlanTasks() {
    return this.request<import("./types").ActionPlanTask[]>("/compliance/action-plans")
  }

  async createActionPlanTask(data: {
    title: string
    description?: string
    ownerId?: string
    dueDate?: string
    priority?: "low" | "medium" | "high" | "critical"
    gapId?: string
    criterionId?: string
    metadata?: Record<string, unknown>
  }) {
    return this.request<import("./types").ActionPlanTask>("/compliance/action-plans", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateActionPlanTask(taskId: string, data: {
    title?: string
    description?: string
    ownerId?: string
    dueDate?: string
    status?: "todo" | "in_progress" | "blocked" | "done" | "archived"
    priority?: "low" | "medium" | "high" | "critical"
    metadata?: Record<string, unknown>
  }) {
    return this.request<import("./types").ActionPlanTask>(`/compliance/action-plans/${taskId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  async getWorkflowRuns() {
    return this.request<import("./types").WorkflowRun[]>("/compliance/workflows/runs")
  }

  async startWorkflowRun(data: {
    workflowName: string
    trigger?: string
    message?: string
    metadata?: Record<string, unknown>
  }) {
    return this.request<import("./types").WorkflowRun>("/compliance/workflows/runs", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async updateWorkflowRun(runId: string, data: {
    status: "queued" | "running" | "success" | "failed" | "canceled"
    message?: string
    metadata?: Record<string, unknown>
  }) {
    return this.request<import("./types").WorkflowRun>(`/compliance/workflows/runs/${runId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  async getAuditTrail(params?: {
    take?: number
    skip?: number
    entity_type?: string
    entity_id?: string
    event_type?: string
  }) {
    const query = new URLSearchParams()
    if (params?.take !== undefined) query.set("take", String(params.take))
    if (params?.skip !== undefined) query.set("skip", String(params.skip))
    if (params?.entity_type) query.set("entity_type", params.entity_type)
    if (params?.entity_id) query.set("entity_id", params.entity_id)
    if (params?.event_type) query.set("event_type", params.event_type)
    const qs = query.toString()
    return this.request<import("./types").AuditTrailItem[]>(`/compliance/audit-trail${qs ? `?${qs}` : ""}`)
  }

  async postCollaborationComment(data: {
    entityType: string
    entityId: string
    text: string
    mentions?: string[]
  }) {
    return this.request<import("./types").CollaborationComment>("/compliance/collaboration/comments", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async getCollaborationComments(entityType: string, entityId: string) {
    return this.request<import("./types").CollaborationComment[]>(`/compliance/collaboration/comments/${entityType}/${entityId}`)
  }

  async getEntityVersions(entityType: string, entityId: string) {
    return this.request<import("./types").VersionEntry[]>(`/compliance/versions/${entityType}/${entityId}`)
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // HORUS APIs (Read-only observations)
  // ═══════════════════════════════════════════════════════════════════════════

  async horusObserve(query?: string) {
    const url = query ? `/horus/observe?query=${encodeURIComponent(query)}` : "/horus/observe"
    return this.request<{ content: string; timestamp: number; state_hash: string }>(url)
  }

  async horusFilesState() {
    return this.request("/horus/state/files")
  }

  async horusGapsState() {
    return this.request("/horus/state/gaps")
  }

  async horusEvidenceState() {
    return this.request("/horus/state/evidence")
  }

  async horusAnalyticsInsights() {
    return this.request<{
      directAnswer: string
      topRisks: Array<{
        id: string
        severity: "positive" | "warning" | "critical" | "info"
        title: string
        description: string
        metric?: string
        actions?: Array<{ label: string; href: string }>
      }>
      nextActions: string[]
      cardInsights: Record<string, string>
      confidence: "High" | "Medium" | "Low"
      counts: Record<string, number>
      analysis: any
      timestamp: number
      state_hash: string
    }>("/horus/analytics/insights")
  }

  async horusExplainAnalyticsPage(payload: { analytics: any; horus?: any }) {
    return this.request<{
      summary: string[]
      topProblems: string[]
      impact: string
      recommendedPlan: string[]
      links: Array<{ label: string; href: string }>
      confidence: "High" | "Medium" | "Low"
    }>("/horus/analytics/explain", {
      method: "POST",
      body: JSON.stringify(payload),
    })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // NOTIFICATION APIs
  // ═══════════════════════════════════════════════════════════════════════════

  async getNotifications() {
    return this.request<import("./types").Notification[]>("/notifications")
  }

  async getUnreadNotifications() {
    return this.request<import("./types").Notification[]>("/notifications/unread")
  }

  async markNotificationRead(id: string) {
    return this.request<{ message: string; notificationId: string; read: boolean }>(`/notifications/${id}`, {
      method: "PUT",
    })
  }

  async markAllNotificationsRead() {
    return this.request<{ message: string; count: number }>("/notifications/read-all", {
      method: "PUT",
    })
  }

  // AI
  async chat(messages: { role: "user" | "assistant"; content: string }[], context?: string) {
    return this.request<import("./types").AIResponse>("/ai/chat", {
      method: "POST",
      body: JSON.stringify({ messages, context }),
    })
  }

  async chatWithFiles(message: string, files: File[]) {
    const formData = new FormData()
    formData.append("message", message)

    // Append all files
    files.forEach((file) => {
      formData.append("files", file)
    })

    const response = await fetch(`${API_BASE_URL}/horus/chat`, {
      method: "POST",
      credentials: "include",
      headers: { ...getAIProviderFetchHeaders() },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "Failed to process files" }))
      throw new Error(error.detail || "Failed to process files")
    }

    return response.json()
  }

  async horusChat(message: string, files?: File[], chatId?: string) {
    const formData = new FormData()
    formData.append("message", message)
    if (chatId) formData.append("chat_id", chatId)

    if (files) {
      files.forEach((file) => {
        formData.append("files", file)
      })
    }

    const response = await fetch(`${API_BASE_URL}/horus/chat`, {
      method: "POST",
      credentials: "include",
      headers: { ...getAIProviderFetchHeaders() },
      body: formData,
    })

    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "Horus chat failed" }))
      throw new Error(error.detail || "Horus chat failed")
    }

    return response.json()
  }

  async horusChatStream(
    message: string,
    files?: File[],
    chatId?: string,
    onChunk?: (chunk: string) => void,
    signal?: AbortSignal
  ) {
    const formData = new FormData()
    formData.append("message", message)
    if (chatId) formData.append("chat_id", chatId)

    if (files) {
      files.forEach((file) => {
        formData.append("files", file)
      })
    }

    const response = await fetch(`${API_BASE_URL}/horus/chat/stream`, {
      method: "POST",
      credentials: "include",
      headers: { ...getAIProviderFetchHeaders() },
      body: formData,
      signal,
    })

    if (!response.ok) {
      const errText = await response.text().catch(() => "")
      let detail = `Streaming failed (${response.status})`
      try {
        const parsed = JSON.parse(errText)
        detail = parsed.detail || parsed.message || detail
      } catch {
        if (errText) detail = errText.slice(0, 200)
      }
      throw new Error(detail)
    }

    const reader = response.body?.getReader()
    const decoder = new TextDecoder()
    let fullText = ""

    if (reader) {
      // All protocol-line parsing is handled by the horus-context streamRemainderRef
      // system which correctly buffers partial protocol lines across chunk boundaries.
      // Keeping this layer simple (pass-through) avoids two-layer buffering interactions.
      try {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          const raw = decoder.decode(value, { stream: true })
          fullText += raw
          if (onChunk) onChunk(raw)
        }
      } catch (err: any) {
        if (err.name === 'AbortError') {
          log('Stream aborted by user')
        } else {
          throw err
        }
      }
    }
    return fullText

  }

  // ═══════════════════════════════════════════════════════════════════════════
  // CLIENT-SIDE RAG (Heuristic)
  // ═══════════════════════════════════════════════════════════════════════════

  async searchRelevantEvidence(query: string): Promise<string> {
    try {
      // Parallel fetch of evidence and gaps metadata
      const [evidence, gaps] = await Promise.all([
        this.getStateEvidence(),
        this.getStateGaps()
      ])

      const terms = query.toLowerCase().split(' ').filter(t => t.length > 3)
      if (terms.length === 0) return ""

      let context = "Relevant Platform Knowledge:\n"

      // 1. Search Evidence matches
      const relevantEvidence = evidence.filter(e =>
        terms.some(t => e.title.toLowerCase().includes(t) || e.ev_type.toLowerCase().includes(t))
      ).slice(0, 5)

      if (relevantEvidence.length > 0) {
        context += "\n[Evidence Found]:\n"
        relevantEvidence.forEach(e => {
          context += `- "${e.title}" (${e.ev_type}) ID: ${e.evidence_id.slice(0, 8)}\n`
        })
      }

      // 2. Search Gap matches
      const relevantGaps = gaps.filter(g =>
        terms.some(t => g.description.toLowerCase().includes(t) || g.standard.toLowerCase().includes(t))
      ).slice(0, 5)

      if (relevantGaps.length > 0) {
        context += "\n[Gaps Found]:\n"
        relevantGaps.forEach(g => {
          context += `- Gap in ${g.standard}: ${g.description} (Severity: ${g.severity})\n`
        })
      }

      return context === "Relevant Platform Knowledge:\n" ? "" : context

    } catch (err) {
      console.error("RAG Search failed:", err)
      return ""
    }
  }

  async getLastChat() {
    return this.request<any>("/horus/history/last")
  }

  async getChatHistory() {
    return this.request<any[]>("/horus/history")
  }

  async getDeepagentsStatus() {
    return this.request<{
      enabled: boolean
      provider_ready: boolean
      mode: string
      result: string | null
      metadata: Record<string, any>
    }>("/deepagents/status")
  }

  async runDeepResearch(prompt: string, chatId?: string | null) {
    return this.request<{
      enabled: boolean
      provider_ready: boolean
      mode: string
      result: string | null
      metadata: Record<string, any>
    }>("/deepagents/research", {
      method: "POST",
      body: JSON.stringify({
        prompt,
        chat_id: chatId ?? null,
      }),
    })
  }

  async getChatMessages(chatId: string) {
    return this.request<any>(`/horus/history/${chatId}`)
  }

  async deleteChat(chatId: string) {
    return this.request(`/horus/history/${chatId}`, { method: "DELETE" })
  }

  async submitMessageFeedback(
    messageId: string,
    chatId: string | null,
    rating: "up" | "down",
    category?: string,
    comment?: string
  ) {
    return this.request("/horus/feedback", {
      method: "POST",
      body: JSON.stringify({
        message_id: messageId,
        chat_id: chatId,
        rating,
        ...(category && { category }),
        ...(comment && { comment }),
      }),
    })
  }

  async generateAnswer(prompt: string, context?: string) {
    return this.request<import("./types").AIResponse>("/ai/generate-answer", {
      method: "POST",
      body: JSON.stringify({ prompt, context }),
    })
  }

  async summarize(content: string, maxLength?: number) {
    return this.request<import("./types").AIResponse>("/ai/summarize", {
      method: "POST",
      body: JSON.stringify({ content, maxLength }),
    })
  }

  async generateComment(text: string, focus?: string) {
    return this.request<import("./types").AIResponse>("/ai/comment", {
      method: "POST",
      body: JSON.stringify({ text, focus }),
    })
  }

  async explain(topic: string, level?: "basic" | "intermediate" | "advanced") {
    return this.request<import("./types").AIResponse>("/ai/explain", {
      method: "POST",
      body: JSON.stringify({ topic, level }),
    })
  }

  async extractEvidence(text: string, criteria?: string) {
    return this.request<import("./types").AIResponse>("/ai/evidence/extract", {
      method: "POST",
      body: JSON.stringify({ text, criteria }),
    })
  }

  async draftDocument(gapId: string, institutionId: string, customInstructions?: string) {
    return this.request<{ status: string; draft_id: string; content: string }>("/ai/draft-document", {
      method: "POST",
      body: JSON.stringify({
        gap_id: gapId,
        institution_id: institutionId,
        custom_instructions: customInstructions,
      }),
    })
  }

  async startMockAudit(institutionId: string, standardId?: string) {
    return this.request<{ session_id: string; initial_message: string }>("/ai/mock-audit/start", {
      method: "POST",
      body: JSON.stringify({ institution_id: institutionId, standard_id: standardId }),
    })
  }

  async sendMockAuditMessage(sessionId: string, content: string) {
    return this.request<{ reply: string }>("/ai/mock-audit/message", {
      method: "POST",
      body: JSON.stringify({ session_id: sessionId, content }),
    })
  }

  // Gap Analysis
  async generateGapAnalysis(
    standardId: string,
    options?: {
      assessmentId?: string
      analysisScope?: "linked" | "selected" | "recent"
      evidenceIds?: string[]
    }
  ) {
    return this.request<{ jobId: string; status: string }>("/gap-analysis/generate", {
      method: "POST",
      body: JSON.stringify({
        standardId,
        assessmentId: options?.assessmentId,
        analysisScope: options?.analysisScope,
        evidenceIds: options?.evidenceIds,
      }),
    })
  }

  async getGapAnalyses() {
    return this.request<import("./types").GapAnalysisListItem[]>("/gap-analysis")
  }

  async getGapAnalysis(id: string) {
    return this.request<import("./types").GapAnalysis>(`/gap-analysis/${id}`)
  }

  async deleteGapAnalysis(id: string) {
    return this.request(`/gap-analysis/${id}`, { method: "DELETE" })
  }

  async archiveGapAnalysis(id: string, archived: boolean = true) {
    return this.request(`/gap-analysis/${id}/archive`, {
      method: "POST",
      body: JSON.stringify({ archived }),
    })
  }

  async getArchivedGapAnalyses() {
    return this.request<import("./types").GapAnalysisListItem[]>("/gap-analysis/archived/list")
  }

  async downloadGapAnalysisReport(id: string) {
    const response = await fetch(`${API_BASE_URL}/gap-analysis/${id}/export`, {
      credentials: "include",
    })
    if (!response.ok) throw new Error("Download failed")
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `gap-analysis-${id.slice(0, 8)}.pdf`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // CALENDAR / MILESTONES
  // ═══════════════════════════════════════════════════════════════════════════

  async getMilestones() {
    return this.request<any[]>("/calendar")
  }

  async createMilestone(data: { title: string; description?: string; dueDate: string; category?: string; priority?: string }) {
    return this.request<any>("/calendar", { method: "POST", body: JSON.stringify(data) })
  }

  async updateMilestone(id: string, data: any) {
    return this.request<any>(`/calendar/${id}`, { method: "PATCH", body: JSON.stringify(data) })
  }

  async deleteMilestone(id: string) {
    return this.request(`/calendar/${id}`, { method: "DELETE" })
  }

  async getArchivedMilestones() {
    return this.request<any[]>("/calendar/archive/list")
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // DOCUMENT DRAFTS
  // ═══════════════════════════════════════════════════════════════════════════

  async getDrafts() {
    return this.request<any[]>("/drafts")
  }

  async createDraft(data: { title: string; content: string; gapId?: string }) {
    return this.request<any>("/drafts", { method: "POST", body: JSON.stringify(data) })
  }

  async getDraft(id: string) {
    return this.request<any>(`/drafts/${id}`)
  }

  async updateDraft(id: string, data: { title?: string; content?: string; status?: string }) {
    return this.request<any>(`/drafts/${id}`, { method: "PATCH", body: JSON.stringify(data) })
  }

  async deleteDraft(id: string) {
    return this.request(`/drafts/${id}`, { method: "DELETE" })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // USER PREFERENCES
  // ═══════════════════════════════════════════════════════════════════════════

  async getPreferences() {
    return this.request<Record<string, any>>("/auth/preferences")
  }

  async savePreferences(prefs: Record<string, any>) {
    return this.request<Record<string, any>>("/auth/preferences", { method: "PUT", body: JSON.stringify(prefs) })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // MOCK AUDIT SESSIONS
  // ═══════════════════════════════════════════════════════════════════════════

  async getMockAuditSessions() {
    return this.request<any[]>("/ai/mock-audit/sessions")
  }

  async getMockAuditSession(sessionId: string) {
    return this.request<any>(`/ai/mock-audit/sessions/${sessionId}`)
  }

  async completeMockAudit(sessionId: string) {
    return this.request<any>(`/ai/mock-audit/sessions/${sessionId}/complete`, { method: "POST" })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // EXPORTS
  // ═══════════════════════════════════════════════════════════════════════════

  async downloadAnalyticsCSV(periodDays?: number) {
    const query = periodDays != null ? `?period=${periodDays}` : ""
    const response = await fetch(`${API_BASE_URL}/analytics/export/csv${query}`, {
      credentials: "include",
    })
    if (!response.ok) throw new Error("Download failed")
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `ayn-analytics-${periodDays || "all"}d.csv`
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  async downloadEvidenceCSV() {
    const response = await fetch(`${API_BASE_URL}/evidence/export/csv`, {
      credentials: "include",
    })
    if (!response.ok) throw new Error("Download failed")
    const blob = await response.blob()
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "ayn-evidence-export.csv"
    document.body.appendChild(a)
    a.click()
    window.URL.revokeObjectURL(url)
    document.body.removeChild(a)
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // ACCESS REQUEST APIs
  // ═══════════════════════════════════════════════════════════════════════════

  async createAccessRequest(data: {
    name: string
    email: string
    institution: string
    role: string
    type: "demo" | "pricing"
    message?: string
  }) {
    return this.request<{
      status: string
      message: string
      request_id: string
      email_sent: boolean
    }>("/access-requests", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async getMyAccessRequest() {
    return this.request<{
      id: string
      status: string
      reviewNote: string | null
      createdAt: string
    } | null>("/access-requests/me")
  }

  async getAccessRequests(params?: { status?: string; skip?: number; take?: number }) {
    const query = new URLSearchParams()
    if (params?.status) query.set("status", params.status)
    if (params?.skip !== undefined) query.set("skip", String(params.skip))
    if (params?.take !== undefined) query.set("take", String(params.take))
    const qs = query.toString()
    return this.request<{
      requests: Array<{
        id: string
        userId: string | null
        name: string
        email: string
        institution: string
        role: string
        type: string
        message: string | null
        status: string
        reviewedBy: string | null
        reviewNote: string | null
        reviewedAt: string | null
        createdAt: string
        updatedAt: string
      }>
      total: number
    }>(`/access-requests${qs ? `?${qs}` : ""}`)
  }

  async reviewAccessRequest(requestId: string, data: { action: "approve" | "reject"; note?: string }) {
    return this.request<{
      id: string
      status: string
      reviewedBy: string
      reviewNote: string | null
      reviewedAt: string
    }>(`/access-requests/${requestId}/review`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }
  // ═══════════════════════════════════════════════════════════════════════════
  // V2 — ACTION CENTER APIs
  // ═══════════════════════════════════════════════════════════════════════════

  async v2GetActionCenterSummary() {
    return this.request<{
      open_tasks: number
      overdue_tasks: number
      open_risks: number
      critical_risks: number
      missing_evidence: number
      needs_review: number
      expiring_soon: number
      overall_readiness: number
    }>("/v2/validation/action-center")
  }

  async v2GetRisks(params?: { status?: string; severity?: string; limit?: number }) {
    const query = new URLSearchParams()
    if (params?.status) query.set("status", params.status)
    if (params?.severity) query.set("severity", params.severity)
    if (params?.limit !== undefined) query.set("limit", String(params.limit))
    const qs = query.toString()
    return this.request<any[]>(`/v2/validation/risks${qs ? `?${qs}` : ""}`)
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // V2 — TASKS APIs
  // ═══════════════════════════════════════════════════════════════════════════

  async v2GetTasks(params?: {
    status?: string
    priority?: string
    assigned_to?: string
    reference_type?: string
    limit?: number
    offset?: number
  }) {
    const query = new URLSearchParams()
    if (params?.status) query.set("status", params.status)
    if (params?.priority) query.set("priority", params.priority)
    if (params?.assigned_to) query.set("assigned_to", params.assigned_to)
    if (params?.reference_type) query.set("reference_type", params.reference_type)
    if (params?.limit !== undefined) query.set("limit", String(params.limit))
    if (params?.offset !== undefined) query.set("offset", String(params.offset))
    const qs = query.toString()
    return this.request<any[]>(`/v2/tasks${qs ? `?${qs}` : ""}`)
  }

  async v2CreateTask(data: {
    title: string
    description?: string
    priority?: "low" | "medium" | "high" | "critical"
    due_date?: string
    assigned_to?: string
    reference_type?: string
    reference_id?: string
  }) {
    return this.request<any>("/v2/tasks", {
      method: "POST",
      body: JSON.stringify(data),
    })
  }

  async v2UpdateTask(taskId: string, data: {
    title?: string
    description?: string
    status?: "open" | "in_progress" | "blocked" | "done" | "archived"
    priority?: "low" | "medium" | "high" | "critical"
    due_date?: string
    assigned_to?: string
  }) {
    return this.request<any>(`/v2/tasks/${taskId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    })
  }

  async v2DeleteTask(taskId: string) {
    return this.request(`/v2/tasks/${taskId}`, { method: "DELETE" })
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // V2 — EVIDENCE APIs
  // ═══════════════════════════════════════════════════════════════════════════

  async v2GetEvidence(params?: {
    status?: string
    file_type?: string
    search?: string
    limit?: number
    offset?: number
  }) {
    const query = new URLSearchParams()
    if (params?.status) query.set("status", params.status)
    if (params?.file_type) query.set("file_type", params.file_type)
    if (params?.search) query.set("search", params.search)
    if (params?.limit !== undefined) query.set("limit", String(params.limit))
    if (params?.offset !== undefined) query.set("offset", String(params.offset))
    const qs = query.toString()
    return this.request<any[]>(`/v2/evidence${qs ? `?${qs}` : ""}`)
  }

  async v2DeleteEvidence(evidenceId: string) {
    return this.request(`/v2/evidence/${evidenceId}`, { method: "DELETE" })
  }

  async v2UploadEvidence(file: File) {
    const formData = new FormData()
    formData.append("file", file)
    const response = await fetch(`${API_BASE_URL}/v2/evidence/upload`, {
      method: "POST",
      credentials: "include",
      headers: { ...getAIProviderFetchHeaders() },
      body: formData,
    })
    if (!response.ok) {
      const error = await response.json().catch(() => ({ detail: "Upload failed" }))
      throw new Error(error.detail || "Upload failed")
    }
    return response.json()
  }

  // ═══════════════════════════════════════════════════════════════════════════
  // V2 — STANDARDS APIs
  // ═══════════════════════════════════════════════════════════════════════════

  async v2GetStandardsTree(params?: { include_scores?: boolean }) {
    const query = new URLSearchParams()
    if (params?.include_scores) query.set("include_scores", "true")
    const qs = query.toString()
    return this.request<any[]>(`/v2/standards/tree${qs ? `?${qs}` : ""}`)
  }

  async v2GetStandardTree(standardId: string) {
    return this.request<any>(`/v2/standards/${standardId}/tree`)
  }

  async v2GetStandardDetail(standardId: string) {
    return this.request<any>(`/v2/standards/${standardId}`)
  }

  async v2GetStandardRequirements(standardId: string) {
    return this.request<any[]>(`/v2/standards/${standardId}/requirements`)
  }
}

export const api = new ApiClient()
