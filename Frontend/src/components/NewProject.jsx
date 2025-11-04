import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import { createRepository } from "../handlers/createRepository";

export default function NewProject() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const form = useForm({
    defaultValues: {
      name: "",
      description: "",
      gitignoreTemplate: "Node",
      initWithReadme: false,
      addGitignore: false,
      addLicense: false,
      licenseTemplate: "mit",
    },
  });

  const handleCreateRepository = async () => {
    const data = form.getValues();
    console.log("Creating repository with:", data);
    const result = await createRepository(data);
    console.log("Create repository result:", result);
    if (!result.success) {
      alert(result.error || "Failed to create repository. Please try again.");
      return;
    }
    console.log("Repository created successfully!");
    setIsDialogOpen(false);
  };
  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Project
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create a new repository</DialogTitle>
          <DialogDescription>
            A repository contains all project files, including the revision
            history.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(handleCreateRepository)}>
          <div className="space-y-4 py-4">
            {/* Repository Name */}
            <div className="space-y-2">
              <Label htmlFor="repo-name">
                Repository name <span className="text-red-500">*</span>
              </Label>
              <Input
                id="repo-name"
                placeholder="my-awesome-website"
                {...form.register("name")}
              />
              <p className="text-xs text-gray-500">
                Great repository names are short and memorable.
              </p>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Textarea
                id="description"
                placeholder="A beautiful static website..."
                rows={3}
                {...form.register("description")}
              />
            </div>

            {/* Initialize with README */}
            <div className="flex items-center space-x-2">
              <Checkbox id="readme" {...form.register("initWithReadme")} />
              <Label
                htmlFor="readme"
                className="text-sm font-normal cursor-pointer"
              >
                Add a README file
              </Label>
            </div>

            {/* Add .gitignore */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="gitignore" {...form.register("addGitignore")} />
                <Label
                  htmlFor="gitignore"
                  className="text-sm font-normal cursor-pointer"
                >
                  Add .gitignore
                </Label>
              </div>
              {form.watch("addGitignore") && (
                <Select {...form.register("gitignoreTemplate")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a template" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="node">Node</SelectItem>
                    <SelectItem value="python">Python</SelectItem>
                    <SelectItem value="react">React</SelectItem>
                    <SelectItem value="nextjs">Next.js</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>

            {/* Choose a license */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="license" {...form.register("addLicense")} />
                <Label
                  htmlFor="license"
                  className="text-sm font-normal cursor-pointer"
                >
                  Choose a license
                </Label>
              </div>
              {form.watch("addLicense") && (
                <Select {...form.register("licenseTemplate")}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose a license" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="mit">MIT License</SelectItem>
                    <SelectItem value="apache">Apache License 2.0</SelectItem>
                    <SelectItem value="gpl">GNU GPLv3</SelectItem>
                    <SelectItem value="bsd">BSD 3-Clause</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
              Cancel
            </Button>
            <button type="submit">Create repository</button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
