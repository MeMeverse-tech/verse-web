import { ethers } from 'ethers'

/**
 * Web3字符串工具库
 */
export const web3StringUtils = {
  /**
   * 格式化地址显示
   * @param address 完整地址
   * @param prefixLength 前缀长度
   * @param suffixLength 后缀长度
   * @returns 格式化后的地址
   */
  formatAddress: (address: string, prefixLength = 6, suffixLength = 4): string => {
    if (!address || address.length < prefixLength + suffixLength) {
      return address || ''
    }
    return `${address.substring(0, prefixLength)}...${address.substring(
      address.length - suffixLength,
    )}`
  },

  /**
   * 检查是否为有效的以太坊地址
   * @param address 待检查的地址
   * @returns 是否为有效地址
   */
  isValidAddress: (address: string): boolean => {
    try {
      return ethers.isAddress(address)
    } catch (error) {
      return false
    }
  },

  /**
   * 将地址转换为校验和格式（大小写混合）
   * @param address 以太坊地址
   * @returns 校验和格式地址
   */
  toChecksumAddress: (address: string): string => {
    try {
      return ethers.getAddress(address)
    } catch (error) {
      return address
    }
  },

  /**
   * 格式化交易哈希显示
   * @param hash 交易哈希
   * @param prefixLength 前缀长度
   * @param suffixLength 后缀长度
   * @returns 格式化后的哈希
   */
  formatTxHash: (hash: string, prefixLength = 6, suffixLength = 4): string => {
    if (!hash || hash.length < prefixLength + suffixLength) {
      return hash || ''
    }
    return `${hash.substring(0, prefixLength)}...${hash.substring(hash.length - suffixLength)}`
  },

  /**
   * 将Wei转换为Ether（或其他单位）
   * @param wei Wei金额（字符串或BigInt）
   * @param decimals 小数位数（默认18）
   * @returns 转换后的金额字符串
   */
  fromWei: (wei: string | bigint, decimals = 18): string => {
    try {
      return ethers.formatUnits(wei, decimals)
    } catch (error) {
      return '0'
    }
  },

  /**
   * 将Ether（或其他单位）转换为Wei
   * @param ether Ether金额
   * @param decimals 小数位数（默认18）
   * @returns Wei金额字符串
   */
  toWei: (ether: string, decimals = 18): string => {
    try {
      return ethers.parseUnits(ether, decimals).toString()
    } catch (error) {
      return '0'
    }
  },

  /**
   * 格式化代币金额显示
   * @param amount 代币金额
   * @param decimals 代币小数位数
   * @param displayDecimals 显示的小数位数
   * @returns 格式化后的金额
   */
  formatTokenAmount: (amount: string | bigint, decimals = 18, displayDecimals = 4): string => {
    try {
      const formatted = ethers.formatUnits(amount, decimals)
      const parts = formatted.split('.')
      if (parts.length === 1) return parts[0]
      return `${parts[0]}.${parts[1].substring(0, displayDecimals)}`
    } catch (error) {
      return '0'
    }
  },

  /**
   * 移除字符串中的0x前缀
   * @param hexString 十六进制字符串
   * @returns 移除0x前缀后的字符串
   */
  removeHexPrefix: (hexString: string): string => {
    if (hexString.startsWith('0x') || hexString.startsWith('0X')) {
      return hexString.substring(2)
    }
    return hexString
  },

  /**
   * 添加0x前缀（如果没有）
   * @param hexString 十六进制字符串
   * @returns 添加0x前缀后的字符串
   */
  addHexPrefix: (hexString: string): string => {
    if (!hexString.startsWith('0x') && !hexString.startsWith('0X')) {
      return `0x${hexString}`
    }
    return hexString
  },
}
