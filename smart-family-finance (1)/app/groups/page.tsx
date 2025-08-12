"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Plus, Users, Settings, Target, Trash2, Edit, ArrowLeft } from "lucide-react"
import { toast } from "sonner"
import Link from "next/link"

export default function GroupsPage() {
  const [activeTab, setActiveTab] = useState("members")
  const [groupName, setGroupName] = useState("The Smith Family")
  const [groupDescription, setGroupDescription] = useState("Our shared financial journey.")
  const [monthlyBudget, setMonthlyBudget] = useState("15000")
  const [members, setMembers] = useState([
    { id: 1, name: "John Smith", email: "john@example.com", role: "Admin", avatar: "/placeholder-user.jpg" },
    { id: 2, name: "Sarah Smith", email: "sarah@example.com", role: "Member", avatar: "/placeholder-user.jpg" },
    { id: 3, name: "Mike Smith", email: "mike@example.com", role: "Member", avatar: "/placeholder-user.jpg" },
  ])
  const [sharedGoals, setSharedGoals] = useState([
    { id: 1, name: "Family Vacation Fund", target: 50000, current: 35000, dueDate: "2025-12-31" },
    { id: 2, name: "New Car Down Payment", target: 100000, current: 15000, dueDate: "2026-06-30" },
  ])
  const [newMember, setNewMember] = useState({ name: "", email: "", role: "Member", avatar: "" })
  const [isAddingMember, setIsAddingMember] = useState(false)
  const [editingMemberId, setEditingMemberId] = useState(null)
  const [newGoal, setNewGoal] = useState({ name: "", target: "", current: "", dueDate: "" })
  const [isAddingGoal, setIsAddingGoal] = useState(false)
  const [editingGoalId, setEditingGoalId] = useState(null)

  const handleAddMember = () => {
    if (newMember.name && newMember.email) {
      setMembers([
        ...members,
        { ...newMember, id: members.length + 1, avatar: newMember.avatar || "/placeholder-user.jpg" },
      ])
      setNewMember({ name: "", email: "", role: "Member", avatar: "" })
      setIsAddingMember(false)
      toast.success("Member added successfully!")
    } else {
      toast.error("Please fill in member name and email.")
    }
  }

  const handleEditMember = (id) => {
    const memberToEdit = members.find((member) => member.id === id)
    if (memberToEdit) {
      setNewMember(memberToEdit)
      setEditingMemberId(id)
      setIsAddingMember(true)
    }
  }

  const handleUpdateMember = () => {
    if (newMember.name && newMember.email && editingMemberId) {
      setMembers(members.map((member) => (member.id === editingMemberId ? { ...newMember, id: member.id } : member)))
      setNewMember({ name: "", email: "", role: "Member", avatar: "" })
      setEditingMemberId(null)
      setIsAddingMember(false)
      toast.success("Member updated successfully!")
    } else {
      toast.error("Please fill in member name and email.")
    }
  }

  const handleDeleteMember = (id) => {
    setMembers(members.filter((member) => member.id !== id))
    toast.success("Member deleted successfully!")
  }

  const handleAddGoal = () => {
    if (newGoal.name && newGoal.target && newGoal.current && newGoal.dueDate) {
      setSharedGoals([
        ...sharedGoals,
        {
          ...newGoal,
          id: sharedGoals.length + 1,
          target: Number.parseFloat(newGoal.target),
          current: Number.parseFloat(newGoal.current),
        },
      ])
      setNewGoal({ name: "", target: "", current: "", dueDate: "" })
      setIsAddingGoal(false)
      toast.success("Goal added successfully!")
    } else {
      toast.error("Please fill all fields for the new goal.")
    }
  }

  const handleEditGoal = (id) => {
    const goalToEdit = sharedGoals.find((goal) => goal.id === id)
    if (goalToEdit) {
      setNewGoal({ ...goalToEdit, target: String(goalToEdit.target), current: String(goalToEdit.current) })
      setEditingGoalId(id)
      setIsAddingGoal(true)
    }
  }

  const handleUpdateGoal = () => {
    if (newGoal.name && newGoal.target && newGoal.current && newGoal.dueDate && editingGoalId) {
      setSharedGoals(
        sharedGoals.map((goal) =>
          goal.id === editingGoalId
            ? {
                ...newGoal,
                id: goal.id,
                target: Number.parseFloat(newGoal.target),
                current: Number.parseFloat(newGoal.current),
              }
            : goal,
        ),
      )
      setNewGoal({ name: "", target: "", current: "", dueDate: "" })
      setEditingGoalId(null)
      setIsAddingGoal(false)
      toast.success("Goal updated successfully!")
    } else {
      toast.error("Please fill all fields for the goal update.")
    }
  }

  const handleDeleteGoal = (id) => {
    setSharedGoals(sharedGoals.filter((goal) => goal.id !== id))
    toast.success("Goal deleted successfully!")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-300 via-teal-400 to-blue-400 p-4">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-sm border-b border-white/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center space-x-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-white">Family Group Management</h1>
              <p className="text-sm text-white/80">Manage your family members, shared goals, and group settings</p>
            </div>
          </div>
        </div>
      </header>
      <Card className="w-full max-w-4xl mx-auto bg-white/90 backdrop-blur-sm shadow-lg border-0">
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-gray-100">
              <TabsTrigger value="members" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
                <Users className="w-4 h-4 mr-2" />
                Members
              </TabsTrigger>
              <TabsTrigger value="goals" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
                <Target className="w-4 h-4 mr-2" />
                Shared Goals
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-teal-500 data-[state=active]:text-white">
                <Settings className="w-4 h-4 mr-2" />
                Group Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="members" className="space-y-6">
              <Card className="bg-white shadow-md border-0">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Family Members</CardTitle>
                    <CardDescription>Manage who is part of your financial group.</CardDescription>
                  </div>
                  <Button
                    className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md"
                    onClick={() => {
                      setIsAddingMember(true)
                      setEditingMemberId(null)
                      setNewMember({ name: "", email: "", role: "Member", avatar: "" })
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Member
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {members.length > 0 ? (
                    members.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-gray-200 bg-gray-50"
                      >
                        <div className="flex items-center space-x-3">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={member.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-medium text-gray-900">{member.name}</p>
                            <p className="text-sm text-gray-600">{member.email}</p>
                            <p className="text-xs text-gray-500">{member.role}</p>
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="text-gray-600">
                              <span className="sr-only">Actions</span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-ellipsis-vertical"
                              >
                                <circle cx="12" cy="12" r="1" />
                                <circle cx="12" cy="5" r="1" />
                                <circle cx="12" cy="19" r="1" />
                              </svg>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleEditMember(member.id)}>
                              <Edit className="mr-2 h-4 w-4" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDeleteMember(member.id)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-600">No members added yet.</p>
                  )}
                </CardContent>
              </Card>

              <Dialog open={isAddingMember} onOpenChange={setIsAddingMember}>
                <DialogContent className="sm:max-w-[425px] bg-white/90 backdrop-blur-sm shadow-lg border-0">
                  <DialogHeader>
                    <DialogTitle>{editingMemberId ? "Edit Member" : "Add New Member"}</DialogTitle>
                    <DialogDescription>
                      {editingMemberId
                        ? "Make changes to this member's details."
                        : "Add a new family member to your group."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">
                        Name
                      </Label>
                      <Input
                        id="name"
                        value={newMember.name}
                        onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="email" className="text-right">
                        Email
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={newMember.email}
                        onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="role" className="text-right">
                        Role
                      </Label>
                      <Input
                        id="role"
                        value={newMember.role}
                        onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="avatar" className="text-right">
                        Avatar URL
                      </Label>
                      <Input
                        id="avatar"
                        value={newMember.avatar}
                        onChange={(e) => setNewMember({ ...newMember, avatar: e.target.value })}
                        placeholder="/placeholder-user.jpg"
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="submit"
                      onClick={editingMemberId ? handleUpdateMember : handleAddMember}
                      className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md"
                    >
                      {editingMemberId ? "Save Changes" : "Add Member"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </TabsContent>

            <TabsContent value="goals" className="space-y-6">
              <Card className="bg-white shadow-md border-0">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Shared Financial Goals</CardTitle>
                    <CardDescription>Track your family's progress towards common financial goals.</CardDescription>
                  </div>
                  <Button
                    className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md"
                    onClick={() => {
                      setIsAddingGoal(true)
                      setEditingGoalId(null)
                      setNewGoal({ name: "", target: "", current: "", dueDate: "" })
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Goal
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  {sharedGoals.length > 0 ? (
                    sharedGoals.map((goal) => (
                      <div key={goal.id} className="p-4 rounded-lg border border-gray-200 bg-gray-50 space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-gray-900">{goal.name}</h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="text-gray-600">
                                <span className="sr-only">Actions</span>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="24"
                                  height="24"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-ellipsis-vertical"
                                >
                                  <circle cx="12" cy="12" r="1" />
                                  <circle cx="12" cy="5" r="1" />
                                  <circle cx="12" cy="19" r="1" />
                                </svg>
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuLabel>Actions</DropdownMenuLabel>
                              <DropdownMenuSeparator />
                              <DropdownMenuItem onClick={() => handleEditGoal(goal.id)}>
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => handleDeleteGoal(goal.id)}>
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <p className="text-sm text-gray-600">
                          Target: ₹{goal.target.toLocaleString()} | Current: ₹{goal.current.toLocaleString()}
                        </p>
                        <Progress value={(goal.current / goal.target) * 100} className="h-2 [&>*]:bg-teal-500" />
                        <p className="text-xs text-gray-500">Due Date: {goal.dueDate}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-600">No shared goals added yet.</p>
                  )}
                </CardContent>
              </Card>

              <Dialog open={isAddingGoal} onOpenChange={setIsAddingGoal}>
                <DialogContent className="sm:max-w-[425px] bg-white/90 backdrop-blur-sm shadow-lg border-0">
                  <DialogHeader>
                    <DialogTitle>{editingGoalId ? "Edit Goal" : "Add New Goal"}</DialogTitle>
                    <DialogDescription>
                      {editingGoalId
                        ? "Update the details for this financial goal."
                        : "Add a new financial goal for your family."}
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="goalName" className="text-right">
                        Goal Name
                      </Label>
                      <Input
                        id="goalName"
                        value={newGoal.name}
                        onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="targetAmount" className="text-right">
                        Target Amount
                      </Label>
                      <Input
                        id="targetAmount"
                        type="number"
                        value={newGoal.target}
                        onChange={(e) => setNewGoal({ ...newGoal, target: e.target.value })}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="currentAmount" className="text-right">
                        Current Amount
                      </Label>
                      <Input
                        id="currentAmount"
                        type="number"
                        value={newGoal.current}
                        onChange={(e) => setNewGoal({ ...newGoal, current: e.target.value })}
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="dueDate" className="text-right">
                        Due Date
                      </Label>
                      <Input
                        id="dueDate"
                        type="date"
                        value={newGoal.dueDate}
                        onChange={(e) => setNewGoal({ ...newGoal, dueDate: e.target.value })}
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="submit"
                      onClick={editingGoalId ? handleUpdateGoal : handleAddGoal}
                      className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md"
                    >
                      {editingGoalId ? "Save Changes" : "Add Goal"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card className="bg-white shadow-md border-0">
                <CardHeader>
                  <CardTitle>Group Settings</CardTitle>
                  <CardDescription>Configure your family group details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="groupName">Group Name</Label>
                    <Input
                      id="groupName"
                      value={groupName}
                      onChange={(e) => setGroupName(e.target.value)}
                      placeholder="The Smith Family"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="groupDescription">Group Description</Label>
                    <Textarea
                      id="groupDescription"
                      value={groupDescription}
                      onChange={(e) => setGroupDescription(e.target.value)}
                      placeholder="Our shared financial journey."
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="monthlyBudget">Monthly Budget (₹)</Label>
                    <Input
                      id="monthlyBudget"
                      type="number"
                      value={monthlyBudget}
                      onChange={(e) => setMonthlyBudget(e.target.value)}
                      placeholder="15000"
                    />
                  </div>
                  <Button className="bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 shadow-md">
                    Save Settings
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-white shadow-md border-0">
                <CardHeader>
                  <CardTitle>Danger Zone</CardTitle>
                  <CardDescription>Actions that cannot be undone.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button variant="destructive" className="w-full">
                    Leave Group
                  </Button>
                  <Button variant="destructive" className="w-full">
                    Delete Group
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
