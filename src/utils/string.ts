import { ethers } from 'ethers'
import dayjs from 'dayjs'

/**
 * 格式化地址显示
 * @param address 完整地址
 * @param prefixLength 前缀长度
 * @param suffixLength 后缀长度
 * @returns 格式化后的地址
 */
export const formatAddress = (address: string, prefixLength = 6, suffixLength = 4): string => {
  if (!address || address.length < prefixLength + suffixLength) {
    return address || ''
  }
  return `${address.substring(0, prefixLength)}...${address.substring(
    address.length - suffixLength,
  )}`
}

/**
 * 检查是否为有效的以太坊地址
 * @param address 待检查的地址
 * @returns 是否为有效地址
 */
export const isValidAddress = (address: string): boolean => {
  try {
    return ethers.isAddress(address)
  } catch (error) {
    return false
  }
}

/**
 * 将地址转换为校验和格式（大小写混合）
 * @param address 以太坊地址
 * @returns 校验和格式地址
 */
export const toChecksumAddress = (address: string): string => {
  try {
    return ethers.getAddress(address)
  } catch (error) {
    return address
  }
}

/**
 * 格式化交易哈希显示
 * @param hash 交易哈希
 * @param prefixLength 前缀长度
 * @param suffixLength 后缀长度
 * @returns 格式化后的哈希
 */
export const formatTxHash = (hash: string, prefixLength = 6, suffixLength = 4): string => {
  if (!hash || hash.length < prefixLength + suffixLength) {
    return hash || ''
  }
  return `${hash.substring(0, prefixLength)}...${hash.substring(hash.length - suffixLength)}`
}

/**
 * 将Wei转换为Ether（或其他单位）
 * @param wei Wei金额（字符串或BigInt）
 * @param decimals 小数位数（默认18）
 * @returns 转换后的金额字符串
 */
export const fromWei = (wei: string | bigint, decimals = 18): string => {
  try {
    return ethers.formatUnits(wei, decimals)
  } catch (error) {
    return '0'
  }
}

/**
 * 将Ether（或其他单位）转换为Wei
 * @param ether Ether金额
 * @param decimals 小数位数（默认18）
 * @returns Wei金额字符串
 */
export const toWei = (ether: string, decimals = 18): string => {
  try {
    return ethers.parseUnits(ether, decimals).toString()
  } catch (error) {
    return '0'
  }
}

/**
 * 移除字符串中的0x前缀
 * @param hexString 十六进制字符串
 * @returns 移除0x前缀后的字符串
 */
export const removeHexPrefix = (hexString: string): string => {
  if (hexString.startsWith('0x') || hexString.startsWith('0X')) {
    return hexString.substring(2)
  }
  return hexString
}

/**
 * 添加0x前缀（如果没有）
 * @param hexString 十六进制字符串
 * @returns 添加0x前缀后的字符串
 */
export const addHexPrefix = (hexString: string): string => {
  if (!hexString.startsWith('0x') && !hexString.startsWith('0X')) {
    return `0x${hexString}`
  }
  return hexString
}

/**
 * 在字符串中间用...省略，并指定两边保留的长度
 * @param str 要处理的字符串
 * @param endsLength 两端保留的长度
 * @returns 处理后的字符串
 */
export const truncateInMiddle = (str: string, endsLength: number): string => {
  if (!str || str.length < endsLength * 2) {
    return str || ''
  }
  return `${str.substring(0, endsLength)}...${str.substring(str.length - endsLength)}`
}

/**
 * Formats a timestamp into a string.
 * @param timestamp - The timestamp to format (in milliseconds).
 * @param format - The desired format string. Defaults to 'YYYY-MM-DD HH:mm:ss'.
 * @returns The formatted time string.
 */
export function formatTime(timestamp: number, format = 'YYYY-MM-DD HH:mm:ss'): string {
  return dayjs(timestamp).format(format)
}

/**
 * Checks if a string is null, undefined, or empty.
 * @param str - The string to check.
 * @returns True if the string is empty, otherwise false.
 */
export function isEmpty(str: string | null | undefined): boolean {
  return str === null || str === undefined || str === ''
}
