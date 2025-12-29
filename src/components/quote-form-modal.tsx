"use client"

import type React from "react"
import { useState } from "react"
import { Calendar, Users, MapPin, Luggage, Send, ArrowRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import Image from "next/image"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"

interface QuoteFormModalProps {
  isOpen: boolean
  onClose: () => void
}

export function QuoteFormModal({ isOpen, onClose }: QuoteFormModalProps) {
  const [tripType, setTripType] = useState("one-way")
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    from: "",
    to: "",
    departure: "",
    returnDate: "",
    guests: "",
    luggage: "0",
    flexibleDates: false,
    petTravel: false,
    specialRequest: "",
  })
  const [multiCityLegs, setMultiCityLegs] = useState([
    { from: "", to: "", departure: "" },
    { from: "", to: "", departure: "" },
  ])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleMultiCityChange = (index: number, field: string, value: string) => {
    setMultiCityLegs((prev) => {
      const updated = [...prev]
      updated[index] = { ...updated[index], [field]: value }
      return updated
    })
  }

  const addMultiCityLeg = () => {
    setMultiCityLegs((prev) => [...prev, { from: "", to: "", departure: "" }])
  }

  const removeMultiCityLeg = (index: number) => {
    if (multiCityLegs.length > 2) {
      setMultiCityLegs((prev) => prev.filter((_, i) => i !== index))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')
    
    const submitData = tripType === "multi-city" 
      ? { tripType, ...formData, legs: multiCityLegs }
      : { tripType, ...formData }
    
    try {
      const response = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      })
      
      if (!response.ok) throw new Error('Failed to submit')
      
      setSubmitStatus('success')
      
      // Reset form after success
      setTimeout(() => {
        onClose()
        setSubmitStatus('idle')
        setFormData({
          fullName: "",
          phone: "",
          email: "",
          from: "",
          to: "",
          departure: "",
          returnDate: "",
          guests: "",
          luggage: "0",
          flexibleDates: false,
          petTravel: false,
          specialRequest: "",
        })
        setMultiCityLegs([
          { from: "", to: "", departure: "" },
          { from: "", to: "", departure: "" },
        ])
        setTripType("one-way")
      }, 2000)
    } catch {
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent 
        className="!fixed !inset-0 !m-0 !h-screen !max-h-screen !w-screen !max-w-none !rounded-none border-0 bg-background p-0 sm:!inset-6 sm:!m-auto sm:!h-auto sm:!max-h-[calc(100vh-3rem)] sm:!w-[calc(100%-3rem)] sm:!max-w-6xl sm:!rounded-2xl sm:border sm:border-brand-soft" 
        showCloseButton={false}
      >
        {/* Background effects */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden sm:rounded-2xl">
          <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-brand-soft blur-3xl" />
          <div className="absolute -bottom-40 -right-40 h-80 w-80 rounded-full bg-brand-soft blur-3xl" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-background/10 via-transparent to-transparent" />
        </div>

        <div className="relative flex h-full flex-col overflow-hidden sm:rounded-2xl">
          {/* Header */}
          <div className="relative shrink-0 border-b border-white/5 bg-background/90 backdrop-blur-xl">
            <div className="absolute inset-0 bg-brand-soft" />
            <div className="relative flex items-center justify-between px-6 py-5 sm:px-10 sm:py-6">
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="absolute inset-0 animate-pulse rounded-full bg-brand-soft blur-xl" />
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-brand-soft bg-elevated p-2">
                    <Image src="/heromain.png" alt="VIA JET" width={25} height={20} className="object-contain" />
                  </div>
                </div>
                <DialogHeader className="space-y-1 text-left">
                  <DialogTitle className="font-trajan text-2xl font-light uppercase tracking-[0.2em] text-white sm:text-3xl">
                    Request <span className="text-brand">Quote</span>
                  </DialogTitle>
                </DialogHeader>
              </div>
              
              <button
                onClick={onClose}
                className="group relative flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-300 hover:border-brand-soft hover:bg-brand-soft"
              >
                <div className="relative h-4 w-4">
                  <div className="absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 rotate-45 bg-white/60 transition-colors group-hover:bg-brand" />
                  <div className="absolute left-1/2 top-1/2 h-4 w-px -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-white/60 transition-colors group-hover:bg-brand" />
                </div>
              </button>
            </div>
          </div>

          {/* Scrollable Form Content */}
          <div className="flex-1 overflow-y-auto overscroll-contain">
            <form onSubmit={handleSubmit} className="p-6 sm:p-10">
              <div className="mx-auto max-w-5xl space-y-10">
                
                {/* Trip Type */}
                <section className="space-y-5">
                  <SectionHeader title="Trip Type" />
                  <RadioGroup value={tripType} onValueChange={setTripType} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      { value: "one-way", label: "One Way", icon: ArrowRight },
                      { value: "round-trip", label: "Round Trip", icon: ArrowRight },
                      { value: "multi-city", label: "Multi City", icon: ArrowRight }
                    ].map((option) => (
                      <label
                        key={option.value}
                        className={`group relative flex cursor-pointer items-center gap-4 rounded-xl border px-5 py-4 transition-all duration-300 ${
                          tripType === option.value
                          ? "border-brand-soft bg-brand-soft shadow-lg"
                          : "border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]"
                        }`}
                      >
                        <RadioGroupItem 
                          value={option.value} 
                          id={option.value} 
                          className="border-white/20 text-brand data-[state=checked]:border-brand-soft data-[state=checked]:bg-brand" 
                        />
                        <span className={`text-xs font-light uppercase tracking-[0.15em] transition-colors ${
                          tripType === option.value ? "text-brand" : "text-white/60 group-hover:text-white/80"
                        }`}>
                          {option.label}
                        </span>
                      </label>
                    ))}
                  </RadioGroup>
                </section>

                <Divider />

                {/* Personal Details */}
                <section className="space-y-5">
                  <SectionHeader title="Personal Details" />
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <FormField
                      id="fullName"
                      label="Full Name"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                    />
                    <FormField
                      id="phone"
                      label="Phone"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                    <FormField
                      id="email"
                      label="Email"
                      type="email"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="sm:col-span-2 lg:col-span-1"
                    />
                  </div>
                </section>

                <Divider />

                {/* Flight Details */}
                <section className="space-y-5">
                  <SectionHeader title="Flight Details" />
                  
                  {/* One-Way and Round-Trip Layout */}
                  {tripType !== "multi-city" && (
                    <>
                      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                        <FormField
                          id="from"
                          label="Departure From"
                          placeholder="City or Airport (e.g., JFK)"
                          value={formData.from}
                          onChange={handleInputChange}
                          required
                          icon={<MapPin className="h-4 w-4 text-brand-muted" />}
                        />
                        <FormField
                          id="to"
                          label="Arrival To"
                          placeholder="City or Airport (e.g., LAX)"
                          value={formData.to}
                          onChange={handleInputChange}
                          required
                          icon={<MapPin className="h-4 w-4 text-brand-muted" />}
                        />
                      </div>
                      <div className={`grid grid-cols-1 gap-5 ${tripType === "round-trip" ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
                        <FormField
                          id="departure"
                          label="Departure Date & Time"
                          type="datetime-local"
                          value={formData.departure}
                          onChange={handleInputChange}
                          required
                          icon={<Calendar className="h-4 w-4 text-brand" />}
                        />
                        {tripType === "round-trip" && (
                          <FormField
                            id="returnDate"
                            label="Return Date & Time"
                            type="datetime-local"
                            value={formData.returnDate}
                            onChange={handleInputChange}
                            required
                            icon={<Calendar className="h-4 w-4 text-brand" />}
                          />
                        )}
                        <FormField
                          id="guests"
                          label="Passengers"
                          type="number"
                          min="1"
                          placeholder="0"
                          value={formData.guests}
                          onChange={handleInputChange}
                          required
                          icon={<Users className="h-4 w-4 text-brand-muted" />}
                        />
                        <FormField
                          id="luggage"
                          label="Luggage / Bags"
                          type="number"
                          min="0"
                          placeholder="0"
                          value={formData.luggage}
                          onChange={handleInputChange}
                          icon={<Luggage className="h-4 w-4 text-brand-muted" />}
                        />
                      </div>
                    </>
                  )}

                  {/* Multi-City Layout */}
                  {tripType === "multi-city" && (
                    <>
                      <div className="space-y-4">
                        {multiCityLegs.map((leg, index) => (
                          <div key={index} className="relative rounded-xl border border-white/5 bg-white/[0.01] p-5">
                            <div className="mb-4 flex items-center justify-between">
                              <span className="text-[10px] font-light uppercase tracking-[0.2em] text-brand">
                                Flight {index + 1}
                              </span>
                              {multiCityLegs.length > 2 && (
                                <button
                                  type="button"
                                  onClick={() => removeMultiCityLeg(index)}
                                  className="text-[10px] uppercase tracking-[0.15em] text-white/40 hover:text-red-400 transition-colors"
                                >
                                  Remove
                                </button>
                              )}
                            </div>
                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                              <div className="space-y-2">
                                <Label className="flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.2em] text-white/40">
                                  <MapPin className="h-4 w-4 text-brand-muted" />
                                  From <span className="text-brand">*</span>
                                </Label>
                                <Input
                                  value={leg.from}
                                  onChange={(e) => handleMultiCityChange(index, "from", e.target.value)}
                                  placeholder="City or Airport"
                                  required
                                  className="h-12 border-white/5 bg-white/[0.02] text-sm font-light text-white placeholder:text-white/20 transition-all hover:border-white/10 focus-visible:border-brand-soft focus-visible:ring-1 focus-visible:ring-brand"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.2em] text-white/40">
                                  <MapPin className="h-4 w-4 text-brand-muted" />
                                  To <span className="text-brand">*</span>
                                </Label>
                                <Input
                                  value={leg.to}
                                  onChange={(e) => handleMultiCityChange(index, "to", e.target.value)}
                                  placeholder="City or Airport"
                                  required
                                  className="h-12 border-white/5 bg-white/[0.02] text-sm font-light text-white placeholder:text-white/20 transition-all hover:border-white/10 focus-visible:border-brand-soft focus-visible:ring-1 focus-visible:ring-brand"
                                />
                              </div>
                              <div className="space-y-2">
                                <Label className="flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.2em] text-white/40">
                                  <Calendar className="h-4 w-4 text-brand" />
                                  Date & Time <span className="text-brand">*</span>
                                </Label>
                                <Input
                                  type="datetime-local"
                                  value={leg.departure}
                                  onChange={(e) => handleMultiCityChange(index, "departure", e.target.value)}
                                  required
                                  className="h-12 border-white/5 bg-white/[0.02] text-sm font-light text-white placeholder:text-white/20 transition-all hover:border-white/10 focus-visible:border-brand-soft focus-visible:ring-1 focus-visible:ring-brand"
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <button
                        type="button"
                        onClick={addMultiCityLeg}
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-white/10 bg-white/[0.01] py-4 text-[10px] uppercase tracking-[0.2em] text-white/50 transition-all hover:border-brand-soft hover:bg-brand-soft hover:text-brand"
                      >
                        <span className="text-lg leading-none">+</span>
                        Add Another Flight
                      </button>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <FormField
                          id="guests"
                          label="Total Passengers"
                          type="number"
                          min="1"
                          placeholder="0"
                          value={formData.guests}
                          onChange={handleInputChange}
                          required
                          icon={<Users className="h-4 w-4 text-brand-muted" />}
                        />
                        <FormField
                          id="luggage"
                          label="Luggage / Bags"
                          type="number"
                          min="0"
                          placeholder="0"
                          value={formData.luggage}
                          onChange={handleInputChange}
                          icon={<Luggage className="h-4 w-4 text-brand-muted" />}
                        />
                      </div>
                    </>
                  )}
                </section>

                <Divider />

                {/* Preferences */}
                <section className="space-y-5">
                  <SectionHeader title="Preferences" />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <ToggleOption
                      checked={formData.flexibleDates}
                      onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, flexibleDates: checked }))}
                      label="Flexible With Dates"
                    />
                    <ToggleOption
                      checked={formData.petTravel}
                      onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, petTravel: checked }))}
                      label="Travelling With Pet"
                    />
                  </div>
                </section>

                <Divider />

                {/* Special Requests */}
                <section className="space-y-5">
                  <SectionHeader title="Special Requests" />
                  <div className="space-y-2">
                    <Label htmlFor="specialRequest" className="text-[10px] font-light uppercase tracking-[0.2em] text-white/40">
                      Additional Requirements
                    </Label>
                    <Textarea
                      id="specialRequest"
                      name="specialRequest"
                      value={formData.specialRequest}
                      onChange={handleInputChange}
                      placeholder="Dietary requirements, special accommodations, or any additional information..."
                      className="min-h-28 resize-none border-white/5 bg-white/[0.02] text-sm font-light text-white placeholder:text-white/20 transition-all hover:border-white/10 focus-visible:border-brand-soft focus-visible:ring-1 focus-visible:ring-brand"
                    />
                  </div>
                </section>

                {/* Submit Status Message */}
                {submitStatus !== 'idle' && (
                  <div className={`rounded-xl border p-5 ${
                    submitStatus === 'success' 
                      ? 'border-green-500/20 bg-green-500/5' 
                      : 'border-red-500/20 bg-red-500/5'
                  }`}>
                    <div className="flex items-center gap-3">
                      {submitStatus === 'success' ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 text-green-500" />
                          <div>
                            <p className="text-sm font-medium text-green-500">Request Submitted Successfully</p>
                            <p className="text-xs text-green-500/70">We&apos;ll be in touch within 24 hours</p>
                          </div>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-5 w-5 text-red-500" />
                          <div>
                            <p className="text-sm font-medium text-red-500">Failed to Submit Request</p>
                            <p className="text-xs text-red-500/70">Please try again or contact us directly</p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {/* Submit */}
                <div className="flex justify-end pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting || submitStatus === 'success'}
                    className="group relative h-14 overflow-hidden rounded-xl gradient-brand px-10 text-[11px] font-light uppercase tracking-[0.3em] text-white shadow-xl transition-all duration-500 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : submitStatus === 'success' ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          Submitted
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          Submit Request
                        </>
                      )}
                    </span>
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Sub-components for cleaner code

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-6 w-1 rounded-full bg-brand" />
      <h3 className="text-sm font-light uppercase tracking-[0.25em] text-brand">{title}</h3>
    </div>
  )
}

function Divider() {
  return (
    <div className="relative">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-white/5" />
      </div>
      <div className="relative flex justify-center">
        <div className="h-1 w-1 rounded-full bg-brand-soft" />
      </div>
    </div>
  )
}

interface FormFieldProps {
  id: string
  label: string
  placeholder?: string
  type?: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  required?: boolean
  icon?: React.ReactNode
  className?: string
  min?: string
}

function FormField({ id, label, placeholder, type = "text", value, onChange, required, icon, className, min }: FormFieldProps) {
  return (
    <div className={`space-y-2 ${className || ""}`}>
      <Label htmlFor={id} className="flex items-center gap-2 text-[10px] font-light uppercase tracking-[0.2em] text-white/40">
        {icon}
        {label}
        {required && <span className="text-brand">*</span>}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        min={min}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="h-12 border-white/5 bg-white/[0.02] text-sm font-light text-white placeholder:text-white/20 transition-all hover:border-white/10 focus-visible:border-brand-soft focus-visible:ring-1 focus-visible:ring-brand"
      />
    </div>
  )
}

interface ToggleOptionProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label: string
}

function ToggleOption({ checked, onCheckedChange, label }: ToggleOptionProps) {
  return (
    <label className={`group flex cursor-pointer items-center gap-4 rounded-xl border px-5 py-4 transition-all duration-300 ${
      checked 
        ? "border-brand-soft bg-brand-soft" 
        : "border-white/5 bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.04]"
    }`}>
      <Switch
        checked={checked}
        onCheckedChange={onCheckedChange}
        className="data-[state=checked]:bg-brand"
      />
      <span className={`text-xs font-light uppercase tracking-[0.15em] transition-colors ${
        checked ? "text-brand" : "text-white/50 group-hover:text-white/70"
      }`}>
        {label}
      </span>
    </label>
  )
}
