"use client"

import { ApplicationList } from "@/components/admin/application-list"
import { CompanyForm } from "@/components/admin/company-form"
import { CollectionEditor } from "@/components/admin/collection-editor"
import { MessageList } from "@/components/admin/message-list"
import { PhotoManager } from "@/components/admin/photo-manager"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { Application, ContactMessage, SiteContent } from "@/lib/schema"

/** Avertissement : rubrique conservée, mais plus affichée sur le site public. */
function NotPublishedNotice() {
  return (
    <p
      role="note"
      className="mb-4 rounded-xl border border-amber-500/40 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-900"
    >
      Depuis la fusion des deux versions du site, les données enregistrées dans cette rubrique ne sont
      plus affichées sur le site public. Elles restent conservées et modifiables ici.
    </p>
  )
}

export function AdminStudio({
  content,
  messages,
  applications,
}: {
  content: SiteContent
  messages: ContactMessage[]
  applications: Application[]
}) {
  return (
    <Tabs defaultValue="presentation" className="gap-6">
      <TabsList className="h-auto w-full flex-wrap justify-start">
        <TabsTrigger value="presentation">Présentation</TabsTrigger>
        <TabsTrigger value="expertises">Expertises</TabsTrigger>
        <TabsTrigger value="values">Valeurs</TabsTrigger>
        <TabsTrigger value="photos">Photos</TabsTrigger>
        <TabsTrigger value="messages">
          Messages
          <Badge variant="secondary">{messages.length}</Badge>
        </TabsTrigger>
        <TabsTrigger value="applications">
          Candidatures
          <Badge variant="secondary">{applications.length}</Badge>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="presentation">
        <NotPublishedNotice />
        <CompanyForm company={content.company} />
      </TabsContent>
      <TabsContent value="expertises">
        <NotPublishedNotice />
        <CollectionEditor kind="expertise" expertises={content.expertises} values={content.values} />
      </TabsContent>
      <TabsContent value="values">
        <NotPublishedNotice />
        <CollectionEditor kind="value" expertises={content.expertises} values={content.values} />
      </TabsContent>
      <TabsContent value="photos">
        <NotPublishedNotice />
        <PhotoManager photos={content.photos} />
      </TabsContent>
      <TabsContent value="messages">
        <MessageList messages={messages} />
      </TabsContent>
      <TabsContent value="applications">
        <ApplicationList applications={applications} />
      </TabsContent>
    </Tabs>
  )
}
