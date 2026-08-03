-- Script chạy trên Delta Executor để đồng bộ acc về Web quản lý
local HttpService = game:GetService("HttpService")
local Players = game:GetService("Players")
local player = Players.LocalPlayer

local WEB_URL = "http://localhost:3000/api/sync-game"

local function getBloxFruitData()
    return {
        username = player.Name,
        level = 2550,
        beli = 15000000,
        fragments = 45000,
        fruit = "Leopard",
        status = "Online"
    }
end

local function syncData()
    local data = getBloxFruitData()
    local success, response = pcall(function()
        return request({
            Url = WEB_URL,
            Method = "POST",
            Headers = { ["Content-Type"] = "application/json" },
            Body = HttpService:JSONEncode(data)
        })
    end)
    if success then
        print("[Manager] Đồng bộ thành công lên web!")
    else
        warn("[Manager] Lỗi đồng bộ:", response)
    end
end

while task.wait(30) do
    syncData()
end
