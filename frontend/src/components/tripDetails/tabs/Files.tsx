import { useFileStore } from "@/store/useFileStore"
import { useFileActions } from "@/hooks/useFile"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { UploadCloud, FileText, X, Loader2 } from "lucide-react"
import { FileDetailDialog } from "../files/FileDetailsDialog"
import { FileCard } from "../files/FileCard"
import { ILLUSTRATIONS } from "@/lib/constants"

const CATEGORIES = [
  "All",
  "Bookings",
  "Tickets",
  "Photos",
  "Guides",
  "Documents",
]

export default function File() {
  const { files, isUploading } = useFileStore()
  const { handleInitialUpload } = useFileActions()
  const setIsDragging = useFileStore((s) => s.setIsDragging)
  const setSelectedFile = useFileStore((s) => s.setSelectedFile)
  const selectedFile = useFileStore((s) => s.selectedFile)
  const activeTab = useFileStore((s) => s.activeTab)
  const isDragging = useFileStore((s) => s.isDragging)
  const setActiveTab = useFileStore((s) => s.setActiveTab)

  // 1. Handle Drag Events
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => setIsDragging(false)

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0])
    }
  }

  const clearSelection = () => setSelectedFile(null)

  const triggerUpload = () => {
    if (selectedFile) {
      handleInitialUpload(selectedFile)
    }
  }

  const filteredFiles =
    activeTab === "All" ? files : files.filter((f) => f.category === activeTab)

  return (
    <div className="px-8 w-full space-y-8">
      {/* Header Section */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            Expedition Assets
          </h1>
          <p className="text-muted-foreground">
            Secure storage for all your voyage documentation
          </p>
        </div>
        <Button
          onClick={triggerUpload}
          disabled={!selectedFile || isUploading}
          className="bg-primary hover:opacity-90 text-primary-foreground rounded-xl px-8 shadow-lg transition-all active:scale-95"
        >
          {isUploading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <UploadCloud className="mr-2 h-4 w-4" />
          )}
          {isUploading ? "Uploading..." : "Add File"}
        </Button>
      </div>

      {/* Drag & Drop Area */}
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`border-2 border-dashed rounded-3xl p-12 transition-all duration-200 flex flex-col items-center justify-center text-center space-y-4 ${
          isDragging
            ? "border-primary bg-primary/10"
            : "border-muted bg-muted/20"
        } ${selectedFile ? "border-emerald-300 bg-emerald-50" : ""}`}
      >
        {!selectedFile ? (
          <>
            <div className="bg-primary/20 p-4 rounded-full">
              <UploadCloud className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-lg font-bold">
                Drop expedition files here
              </h3>
              <p className="text-sm text-muted-foreground">
                PDF, JPG, PNG, or XLSX
              </p>
            </div>
            <div className="relative">
              <Button
                variant="secondary"
                className="bg-secondary/10 text-secondary-foreground hover:bg-secondary/20 rounded-xl"
              >
                Select Files
              </Button>
              <input
                type="file"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleFileChange}
              />
            </div>
          </>
        ) : (
          /* 2. File Selected Preview UI */
          <div className="flex flex-col items-center space-y-3 animate-in fade-in zoom-in duration-300">
            <div className="relative">
              <div className="bg-emerald-100 p-4 rounded-2xl">
                <FileText className="h-10 w-10 text-emerald-600" />
              </div>
              <button
                onClick={clearSelection}
                className="absolute -top-2 -right-2 bg-white border shadow-sm rounded-full p-1 hover:text-red-500 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div>
              <p className="font-bold text-foreground">
                {selectedFile.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {(selectedFile.size / 1024).toFixed(1)} KB • Ready for processing
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Category Tabs */}
      <Tabs defaultValue="All" onValueChange={setActiveTab} className="w-full">
        <TabsList className="bg-transparent gap-4">
          {CATEGORIES.map((cat) => (
            <TabsTrigger
              key={cat}
              value={cat}
              className="rounded-full px-8 border border-border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary transition-all cursor-pointer shadow-sm"
            >
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {filteredFiles.length === 0 && (
        <div className="mx-auto w-full flex flex-col items-center justify-center py-12">
          <img
            src={ILLUSTRATIONS.EMPTY_FILES}
            alt="Empty state"
            className="w-56 h-56"
          />
          <p className="text-foreground text-2xl font-bold mt-4 tracking-tight">
            No assets found
          </p>
        </div>
      )}
      {/* Files Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-5">
        {filteredFiles.map((file) => (
          <FileCard key={file._id} file={file} />
        ))}
      </div>

      {/* Detail Dialog Popup - Should clear selection when saved successfully */}
      <FileDetailDialog />
    </div>
  )
}
