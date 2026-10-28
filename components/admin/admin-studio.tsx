"use client"

import { CompanyForm } from "@/components/admin/company-form"
import { CollectionEditor } from "@/components/admin/collection-editor"
import { MessageList } from "@/components/admin/message-list"
import { PhotoManager } from "@/components/admin/photo-manager"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { ContactMessage, SiteContent } from "@/lib/schema"

export function AdminStudio({
  content,
  messages,
}: {
  content: SiteContent
  messages: ContactMessage[]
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
      </TabsList>
      <TabsContent value="presentation">
        <CompanyForm company={content.company} />
      </TabsContent>
      <TabsContent value="expertises">
        <CollectionEditor kind="expertise" expertises={content.expertises} values={content.values} />
      </TabsContent>
      <TabsContent value="values">
        <CollectionEditor kind="value" expertises={content.expertises} values={content.values} />
      </TabsContent>
      <TabsContent value="photos">
        <PhotoManager photos={content.photos} />
      </TabsContent>
      <TabsContent value="messages">
        <MessageList messages={messages} />
      </TabsContent>
    </Tabs>
  )
}
